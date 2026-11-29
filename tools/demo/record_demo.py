#!/usr/bin/env python3
"""Record real simulator UI into temporary files. Requires Xcode; no app edits or packages."""
import argparse,json,shutil,subprocess,signal,time
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('--repo',type=Path,required=True);p.add_argument('--work',type=Path,required=True);p.add_argument('--device',required=True);p.add_argument('--packages',type=Path);a=p.parse_args()
if a.work.exists() and any(a.work.iterdir()):
 p.error('--work must be empty or new; existing recordings are never overwritten')
a.work.mkdir(parents=True,exist_ok=True)
staging=a.work/'project';shutil.copytree(a.repo/'ios',staging/'ios',dirs_exist_ok=True,ignore=shutil.ignore_patterns('xcuserdata', 'Auth.local.xcconfig'))
harness=Path(__file__).with_name('DemoWalkthrough.swift').read_text()
test=staging/'ios/RushHourUITests/NavigationTests.swift';test.write_text(test.read_text()+'\n'+harness)
def run(*args):subprocess.run(args,check=True)
run('xcrun','simctl','status_bar',a.device,'override','--time','9:41','--dataNetwork','wifi','--wifiMode','active','--wifiBars','3','--batteryState','charged','--batteryLevel','100')
video=a.work/'raw.mov';markers=[];recording=None
try:
 with (a.work/'recorder.log').open('w') as log:
  recording=subprocess.Popen(['xcrun','simctl','io',a.device,'recordVideo','--codec=h264',str(video)],stderr=subprocess.PIPE,stdout=log,text=True)
  for line in recording.stderr:
   log.write(line);log.flush()
   if 'Recording started' in line:
    origin=time.time();break
  else:raise RuntimeError('Recorder did not start')
  with (a.work/'walkthrough.log').open('w') as output:
   command=['xcodebuild','-project','ios/RushHour.xcodeproj','-scheme','RushHour','-configuration','Debug','-destination',f'platform=iOS Simulator,id={a.device}','-derivedDataPath',str(a.work/'build'),'-resultBundlePath',str(a.work/'walkthrough.xcresult'),'-parallel-testing-enabled','NO','-only-testing:RushHourUITests/DemoWalkthrough/testRecord','test']
   if a.packages: command[1:1] = ['-clonedSourcePackagesDirPath',str(a.packages)]
   task=subprocess.Popen(command,cwd=staging,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True)
   for line in task.stdout:
    output.write(line);output.flush()
    if line.startswith('DEMO|'):
     _,name,epoch,duration=line.strip().split('|');markers.append({'name':name,'start':float(epoch)-origin,'duration':float(duration)});print('Recorded',name,flush=True)
   code=task.wait()
   (a.work/'segments.json').write_text(json.dumps({'recording_origin_epoch':origin,'segments':markers,'test_exit_code':code},indent=2)+'\n')
   if code:raise RuntimeError(f'Walkthrough failed: {code}')
finally:
 if recording and recording.poll() is None:
  recording.send_signal(signal.SIGINT);recording.wait(timeout=60)
 run('xcrun','simctl','status_bar',a.device,'clear')
print('Recording complete:',video,flush=True)
