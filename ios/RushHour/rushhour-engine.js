"use strict";
var RushHourModule = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // dist/src/index.js
  var index_exports = {};
  __export(index_exports, {
    engine: () => engine,
    guidance: () => guidance
  });

  // dist/src/data.js
  var b = {
    "cash": 12e3,
    "demand": 420,
    "ticket": 14,
    "cost": 0.35,
    "capacity": 480,
    "wages": 1625,
    "rent": 3e3,
    "fixed": 1e3,
    "season": [
      [
        0.8,
        0.84,
        0.87,
        0.89
      ],
      [
        0.95,
        1.02,
        1.08,
        1.15
      ],
      [
        1.25,
        1.35,
        1.42,
        1.38
      ],
      [
        0.9,
        0.78,
        0.68,
        0.64
      ]
    ],
    "days": [
      0.1,
      0.1,
      0.11,
      0.12,
      0.18,
      0.22,
      0.17
    ],
    "capacityFactors": [
      0.7,
      0.85,
      1,
      1.15,
      1.28
    ],
    "wageFactors": [
      0.72,
      0.86,
      1,
      1.2,
      1.4
    ],
    "sigma": [
      0.05,
      0.12,
      0.22
    ],
    "cover": [
      0.85,
      1.05,
      1.35
    ],
    "eventImpact": [
      0.7,
      1,
      1.5
    ],
    "positiveShare": [
      0.35,
      0.4,
      0.45
    ],
    "eventCosts": {
      "emergencyStock": 600,
      "substituteCover": 0.5,
      "standardResponse": 250
    },
    "backupFee": 250,
    "backupCostMultiplier": 1.04,
    "trainingCost": 300,
    "tempWeeklyWages": 250,
    "tempDurationDays": 21,
    "tempCapacityMultiplier": 1.15,
    "trainingCapacityMultiplier": 1.05,
    "overdraftFee": 100,
    "spoilageRate": 0.08,
    "perishableShare": 0.6,
    "supplierDelay": [
      0.1,
      0.3
    ],
    "supplierVolatility": [
      0.6,
      1,
      1.5
    ],
    "backupDelayMultiplier": 0.3,
    "priceElasticity": 1.2,
    "sensitiveElasticity": 1.8,
    "popularityBase": 0.7,
    "popularityMultiplier": 0.6,
    "weekdayDealLift": 0.12,
    "weekdayDealDiscount": 0.1,
    "loyaltyLift": [
      0.04,
      0.06,
      0.08,
      0.1
    ],
    "localAdsLift": 0.1,
    "promoFullBudget": 1e3,
    "promoWeeklyPopularity": 2,
    "queueLimit": 40,
    "walkAwayShare": 0.5,
    "baseWait": 8,
    "waitFactor": 40,
    "waitThreshold": 0.8,
    "waitExponent": 1.5,
    "fatigueCapacityFactor": 0.5,
    "fatigueChange": 0.04,
    "utilisationThreshold": 1.05,
    "trainingReviewBonus": 0.1,
    "satisfactionBase": 4.6,
    "waitPenalty": 0.035,
    "stockoutPenalty": 1.2,
    "qualityPenalty": 0.8,
    "fairPriceThreshold": 5,
    "highPricePenalty": 0.04,
    "discountFairness": 0.02,
    "reviewSmoothing": 0.25,
    "popularityReviewFactor": 4,
    "popularityReviewNeutral": 3.5,
    "popularityReviewScale": 1.5,
    "popularityDecay": 1,
    "moralePenalty": 6,
    "moraleBonus": 3,
    "moraleBonusUtilisation": 0.95,
    "trustGain": 3,
    "scoreWeights": {
      "reviews": 0.3,
      "profit": 0.3,
      "popularity": 0.25,
      "goal": 0.15
    },
    "goalThresholds": {
      "reserve": 2e3,
      "wait": 15,
      "reviewServiceGain": 0.3,
      "growth": 15,
      "utilisation": 1.05,
      "waste": 6,
      "reviewWasteTolerance": 0.1,
      "reviewGain": 0.5
    },
    "scoreProfitMargin": 0.15,
    "scoreReviewMin": 2.5,
    "scoreReviewMax": 4.8,
    "scorePopularityOffset": 15,
    "scorePopularityRange": 45,
    "crisisScoreCap": 60
  };
  var situations = [
    {
      "id": "sup_unreliable",
      "title": "Unreliable main supplier",
      "summary": "supplierTrust 45; delay chance 30%",
      "opening": "Delivery warning before the first busy weekend",
      "challenge": "supply_inventory",
      "keywords": [
        "unreliable",
        "main",
        "supplier"
      ],
      "startingHighlights": [
        "supplierTrust 45; delay chance 30%"
      ],
      "openingTemplateId": "supplier_delay_warning",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "sup_spoilage",
      "title": "Spoilage after a big stock-up",
      "summary": "$3,500 extra aging stock; cash -$2,500",
      "opening": "Stock is ageing; sell, discount or hold?",
      "challenge": "supply_inventory",
      "keywords": [
        "spoilage",
        "after",
        "a",
        "big",
        "stock-up"
      ],
      "startingHighlights": [
        "$3,500 extra aging stock; cash -$2,500"
      ],
      "openingTemplateId": "spoilage_risk",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "sup_single",
      "title": "Single supplier, no backup",
      "summary": "backup unavailable until month 2 unless bought",
      "opening": "Supplier raises prices with short notice",
      "challenge": "supply_inventory",
      "keywords": [
        "single",
        "supplier,",
        "no",
        "backup"
      ],
      "startingHighlights": [
        "backup unavailable until month 2 unless bought"
      ],
      "openingTemplateId": "supplier_price_hike",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "pro_quiet_weekdays",
      "title": "Quiet weekdays",
      "summary": "Mon to Thu demand x0.75; staff idle",
      "opening": "Offer to test a weekday deal",
      "challenge": "promotion_demand",
      "keywords": [
        "quiet",
        "weekdays"
      ],
      "startingHighlights": [
        "Mon to Thu demand x0.75; staff idle"
      ],
      "openingTemplateId": "weekday_slump",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "pro_discount_habit",
      "title": "Discount dependence",
      "summary": "popularity 60; margin thin; promoMult sensitive",
      "opening": "Regulars only come on deal days",
      "challenge": "promotion_demand",
      "keywords": [
        "discount",
        "dependence"
      ],
      "startingHighlights": [
        "popularity 60; margin thin; promoMult sensitive"
      ],
      "openingTemplateId": "discount_regret",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "pro_unknown",
      "title": "Great food, few people know",
      "summary": "popularity 25; reviews 4.5",
      "opening": "A local blogger wants a visit",
      "challenge": "promotion_demand",
      "keywords": [
        "great",
        "food,",
        "few",
        "people",
        "know"
      ],
      "startingHighlights": [
        "popularity 25; reviews 4.5"
      ],
      "openingTemplateId": "viral_local_mention",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "sta_peak_slow",
      "title": "Peak-hour slowdown",
      "summary": "capacity -10%; utilisation near 1.0 in weekends",
      "opening": "Friday queue passes 30 minutes",
      "challenge": "staffing_capacity",
      "keywords": [
        "peak-hour",
        "slowdown"
      ],
      "startingHighlights": [
        "capacity -10%; utilisation near 1.0 in weekends"
      ],
      "openingTemplateId": "promo_success_overload",
      "openingDay": 5,
      "openingChoices": []
    },
    {
      "id": "sta_turnover",
      "title": "High staff turnover",
      "summary": "morale 40; wage +5%",
      "opening": "Two staff hand in notice",
      "challenge": "staffing_capacity",
      "keywords": [
        "high",
        "staff",
        "turnover"
      ],
      "startingHighlights": [
        "morale 40; wage +5%"
      ],
      "openingTemplateId": "staff_absence",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "sta_weekend",
      "title": "Weekend chaos",
      "summary": "day weights shift +20% to Fri to Sun",
      "opening": "Saturday booking collides with a staff gap",
      "challenge": "staffing_capacity",
      "keywords": [
        "weekend",
        "chaos"
      ],
      "startingHighlights": [
        "day weights shift +20% to Fri to Sun"
      ],
      "openingTemplateId": "group_booking_walkin",
      "openingDay": 6,
      "openingChoices": []
    },
    {
      "id": "pri_cost_rise",
      "title": "Ingredient costs rising",
      "summary": "ingredient cost 39%; elasticity 1.2",
      "opening": "Supplier notice of another increase",
      "challenge": "pricing_profit",
      "keywords": [
        "ingredient",
        "costs",
        "rising"
      ],
      "startingHighlights": [
        "ingredient cost 39%; elasticity 1.2"
      ],
      "openingTemplateId": "cost_rise_notice",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "pri_underpriced",
      "title": "Underpriced best-seller",
      "summary": "best-seller 30% of orders at margin 45% of normal",
      "opening": "Regulars love the dish; raise its price?",
      "challenge": "pricing_profit",
      "keywords": [
        "underpriced",
        "best-seller"
      ],
      "startingHighlights": [
        "best-seller 30% of orders at margin 45% of normal"
      ],
      "openingTemplateId": "price_complaint",
      "openingDay": 3,
      "openingChoices": [
        "Raise best-seller price",
        "Keep price",
        "Reduce portion"
      ]
    },
    {
      "id": "pri_sensitive",
      "title": "Price-sensitive neighbourhood",
      "summary": "elasticity 1.8; reviews 4.2",
      "opening": "Neighbouring spot cuts prices",
      "challenge": "pricing_profit",
      "keywords": [
        "price-sensitive",
        "neighbourhood"
      ],
      "startingHighlights": [
        "elasticity 1.8; reviews 4.2"
      ],
      "openingTemplateId": "rival_promo",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "exp_slow_service",
      "title": "Good food, slow service",
      "summary": "reviews 3.7 mostly from waits; capacity -5%",
      "opening": "A review mentions a 40-minute wait",
      "challenge": "experience_reputation",
      "keywords": [
        "good",
        "food,",
        "slow",
        "service"
      ],
      "startingHighlights": [
        "reviews 3.7 mostly from waits; capacity -5%"
      ],
      "openingTemplateId": "review_blowup",
      "openingDay": 3,
      "openingChoices": [
        "Adjust staffing",
        "Simplify menu",
        "Apologize"
      ]
    },
    {
      "id": "exp_inconsistent",
      "title": "Inconsistent quality",
      "summary": "qualityIssueShare 12% until training",
      "opening": "A dish comes out wrong for a regular",
      "challenge": "experience_reputation",
      "keywords": [
        "inconsistent",
        "quality"
      ],
      "startingHighlights": [
        "qualityIssueShare 12% until training"
      ],
      "openingTemplateId": "review_blowup",
      "openingDay": 3,
      "openingChoices": [
        "Retrain staff",
        "Replace dish",
        "Apologize"
      ]
    },
    {
      "id": "exp_low_repeat",
      "title": "Few repeat customers",
      "summary": "loyalty low: popularity decays 2 per week",
      "opening": "Loyalty stamp idea from a customer",
      "challenge": "experience_reputation",
      "keywords": [
        "few",
        "repeat",
        "customers"
      ],
      "startingHighlights": [
        "loyalty low: popularity decays 2 per week"
      ],
      "openingTemplateId": "loyal_regulars_feedback",
      "openingDay": 3,
      "openingChoices": [
        "Start loyalty stamps",
        "Ask for a referral",
        "Keep current plan"
      ]
    }
  ];
  var events = [
    {
      "id": "supplier_delay_warning",
      "condition": "Trust low, no backup",
      "choices": [
        "Emergency stock",
        "simplify menu",
        "sign backup"
      ],
      "followup": "backup_supplier_offer"
    },
    {
      "id": "supplier_price_hike",
      "condition": "Nov or Dec, no fixed-price contract",
      "choices": [
        "Lock price now",
        "absorb",
        "switch"
      ],
      "followup": "cost_rise_notice"
    },
    {
      "id": "backup_supplier_offer",
      "condition": "After 1 resolved without backup",
      "choices": [
        "Sign",
        "decline"
      ],
      "followup": "supplier_trust change"
    },
    {
      "id": "supplier_early_payment_demand",
      "condition": "Cash low after a stock-up or contract",
      "choices": [
        "Pay now",
        "negotiate",
        "reduce order"
      ],
      "followup": "overdraft risk"
    },
    {
      "id": "spoilage_risk",
      "condition": "Stock above 1.3x demand in a quiet week",
      "choices": [
        "Discount",
        "donate",
        "hold"
      ],
      "followup": "waste entries"
    },
    {
      "id": "delivery_substitute_offer",
      "condition": "Delay occurs",
      "choices": [
        "Accept substitute at small saving"
      ],
      "followup": "review effect"
    },
    {
      "id": "staff_absence",
      "condition": "Morale below 50 or random",
      "choices": [
        "Cover shifts",
        "temp worker",
        "close early"
      ],
      "followup": "burnout"
    },
    {
      "id": "staff_burnout",
      "condition": "Utilisation >1.05 for 2 weeks",
      "choices": [
        "Rest day",
        "bonus",
        "ignore"
      ],
      "followup": "turnover"
    },
    {
      "id": "temp_staff_offer",
      "condition": "December or after 7/8",
      "choices": [
        "Hire temp for 3 weeks"
      ],
      "followup": "hire_cost_regret"
    },
    {
      "id": "training_payoff",
      "condition": "Training bought in October, December",
      "choices": [
        "Use in rush"
      ],
      "followup": "capacity bonus applies"
    },
    {
      "id": "weekday_slump",
      "condition": "Weekday utilisation < 0.6",
      "choices": [
        "Run weekday deal",
        "cut hours"
      ],
      "followup": "discount_regret"
    },
    {
      "id": "viral_local_mention",
      "condition": "Random; higher weight when unpredictable",
      "choices": [
        "Lean in",
        "stay steady"
      ],
      "followup": "promo_success_overload"
    },
    {
      "id": "promo_success_overload",
      "condition": "Promotion lift pushes utilisation >1.1",
      "choices": [
        "Limit orders",
        "add staff",
        "push on"
      ],
      "followup": "review blowup"
    },
    {
      "id": "discount_regret",
      "condition": "Discount orders >35% of weekday orders",
      "choices": [
        "End deal",
        "keep",
        "swap to loyalty"
      ],
      "followup": "popularity change"
    },
    {
      "id": "catering_booking_offer",
      "condition": "Nov or Dec, capacity headroom or not",
      "choices": [
        "Accept",
        "negotiate smaller",
        "decline"
      ],
      "followup": "catering_deposit_due, catering_delivery_day"
    },
    {
      "id": "group_booking_walkin",
      "condition": "Random, weekend",
      "choices": [
        "Accept group",
        "decline"
      ],
      "followup": "kitchen backlog"
    },
    {
      "id": "rival_promo",
      "condition": "Rule-based rival reacts to your prices",
      "choices": [
        "Match",
        "ignore",
        "differentiate"
      ],
      "followup": "rival_copies_offering"
    },
    {
      "id": "rival_copies_offering",
      "condition": "After premium or loyalty move",
      "choices": [
        "Respond",
        "hold"
      ],
      "followup": "market share"
    },
    {
      "id": "price_complaint",
      "condition": "priceAdjustPct > 8 and reviews falling",
      "choices": [
        "Hold",
        "roll back",
        "explain value"
      ],
      "followup": "review effect"
    },
    {
      "id": "cost_rise_notice",
      "condition": "Ingredient cost up",
      "choices": [
        "Raise prices",
        "shrink portions",
        "absorb"
      ],
      "followup": "price_complaint"
    },
    {
      "id": "review_blowup",
      "condition": "Reviews drop 0.3+ in 2 weeks",
      "choices": [
        "Respond",
        "compensate",
        "ignore"
      ],
      "followup": "popularity change"
    },
    {
      "id": "loyal_regulars_feedback",
      "condition": "Reviews >= 4.3",
      "choices": [
        "Ask for a referral",
        "thank only"
      ],
      "followup": "popularity gain"
    },
    {
      "id": "holiday_party_rush",
      "condition": "December week 2 to 3",
      "choices": [
        "Take bookings",
        "cap at capacity"
      ],
      "followup": "kitchen backlog"
    },
    {
      "id": "january_cash_squeeze",
      "condition": "January, cash low, commitments open",
      "choices": [
        "Cut hours",
        "negotiate",
        "use reserve"
      ],
      "followup": "hire_cost_regret"
    },
    {
      "id": "stock_clearance_choice",
      "condition": "January, excess stock",
      "choices": [
        "Special menu",
        "donate",
        "hold"
      ],
      "followup": "waste entries"
    },
    {
      "id": "hire_cost_regret",
      "condition": "January, December hires still on payroll",
      "choices": [
        "End temp",
        "keep",
        "retrain"
      ],
      "followup": "wage commitments"
    },
    {
      "id": "weekly_cost_check",
      "condition": "A routine review of the next stock order is due. No new supplier failure is implied.",
      "choices": [
        "Keep purchasing",
        "Move to lean purchasing",
        "Move to standard purchasing"
      ],
      "followup": "Next weekly purchase"
    },
    {
      "id": "service_check",
      "condition": "A routine service planning check is due. No new staffing failure is implied.",
      "choices": [
        "Keep staffing",
        "Add hours",
        "Reduce hours"
      ],
      "followup": "Next operating day"
    }
  ];
  var text = {
    "forecastRoles": [
      "Prepare",
      "Grow",
      "Survive",
      "Recover"
    ],
    "forecastEvents": [
      [
        "Opening challenge",
        "Regular weekly deliveries"
      ],
      [
        "Growing demand",
        "Possible catering enquiries"
      ],
      [
        "Holiday rush",
        "Potential staff and kitchen pressure"
      ],
      [
        "Post-holiday slowdown",
        "Review outstanding commitments"
      ]
    ],
    "highlights": {
      "retry": "Try adjusting staffing and purchasing on your next run.",
      "cateringMet": "A catering booking delivered on time, using reserved kitchen capacity.",
      "cateringFailed": "A catering booking could not be delivered; the deposit was refunded.",
      "cashCrisis": "At least one month ended with negative cash.",
      "goalAchieved": "You achieved the selected season goal."
    }
  };
  var playerGuidance = {
    "briefings": {
      "sup_unreliable": {
        "title": "Your main supplier is unreliable",
        "body": "Deliveries may arrive late, leaving you unable to serve customers even when your kitchen has room.",
        "startingCondition": "Supplier trust starts at 45/100; base delivery delay risk is 30% before volatility or backup protection.",
        "mission": "Protect ingredient availability without overspending.",
        "watch": [
          "Stock",
          "supplier trust",
          "cash"
        ]
      },
      "sup_spoilage": {
        "title": "You have too much aging stock",
        "body": "Ingredients already in storage may spoil before you can sell them.",
        "startingCondition": "You start with 714 servings and $9,500 cash. Existing stock is valued at $3,500.",
        "mission": "Use existing stock before buying more; protect cash and reviews.",
        "watch": [
          "Stock",
          "waste",
          "cash"
        ]
      },
      "sup_single": {
        "title": "You rely on one supplier",
        "body": "A single supplier can raise prices or interrupt deliveries without a convenient alternative.",
        "startingCondition": "A backup supplier is restricted for the opening warning in October unless already arranged.",
        "mission": "Balance price certainty, supplier trust and cash.",
        "watch": [
          "Supplier trust",
          "ingredient cost",
          "cash"
        ]
      },
      "pro_quiet_weekdays": {
        "title": "Weekdays are too quiet",
        "body": "Your restaurant has fewer customers early in the week, leaving staff and kitchen capacity unused.",
        "startingCondition": "Monday\u2013Thursday demand is 25% below the otherwise expected level.",
        "mission": "Attract weekday customers without giving away too much margin.",
        "watch": [
          "Demand",
          "wages",
          "profit"
        ]
      },
      "pro_discount_habit": {
        "title": "Customers wait for discounts",
        "body": "Your restaurant is well known, but discount-driven demand can reduce earnings per order.",
        "startingCondition": "Popularity starts at 60/100; this situation responds more strongly to promotions.",
        "mission": "Build repeat demand while protecting earnings per meal.",
        "watch": [
          "Profit",
          "popularity",
          "promotion costs"
        ]
      },
      "pro_unknown": {
        "title": "Great food, but few people know you",
        "body": "Customers who visit like your food, but awareness is low.",
        "startingCondition": "Reviews start at 4.5/5 and popularity at 25/100.",
        "mission": "Grow awareness without overwhelming the kitchen.",
        "watch": [
          "Popularity",
          "reviews",
          "capacity"
        ]
      },
      "sta_peak_slow": {
        "title": "Your kitchen struggles at busy times",
        "body": "Orders arrive faster than your kitchen can prepare them, especially on busy days.",
        "startingCondition": "Kitchen capacity is 10% below normal.",
        "mission": "Serve more of the rush without making labor costs unsustainable.",
        "watch": [
          "Wait times",
          "staffing",
          "reviews"
        ]
      },
      "sta_turnover": {
        "title": "Your team is stretched",
        "body": "Low staff morale and higher labor costs make the restaurant harder to run.",
        "startingCondition": "Staff morale starts at 40/100; base wages are 5% higher.",
        "mission": "Protect team morale while keeping payroll affordable.",
        "watch": [
          "Morale",
          "wages",
          "waiting time"
        ]
      },
      "sta_weekend": {
        "title": "Weekends are unusually busy",
        "body": "A larger share of customers visits Friday through Sunday; weekdays are quieter in comparison.",
        "startingCondition": "Weekend demand weights are 20% higher than normal; weekday weights are reduced.",
        "mission": "Prepare for peak days rather than just average weekly demand.",
        "watch": [
          "Peak-day capacity",
          "stock",
          "waits"
        ]
      },
      "pri_cost_rise": {
        "title": "Ingredients are getting expensive",
        "body": "Food costs are eating into the money you keep from every order.",
        "startingCondition": "Ingredient cost starts at 39% of the $14 base ticket, rather than 35%.",
        "mission": "Restore margin without driving customers away.",
        "watch": [
          "Ingredient cost",
          "prices",
          "reviews"
        ]
      },
      "pri_underpriced": {
        "title": "Your best-seller earns too little",
        "body": "A popular dish has weak margins; many sales do not necessarily translate into strong profit.",
        "startingCondition": "The scenario models a higher blended ingredient cost.",
        "mission": "Improve profit per order while retaining customers.",
        "watch": [
          "Prices",
          "profit",
          "reviews"
        ]
      },
      "pri_sensitive": {
        "title": "Customers are sensitive to prices",
        "body": "Even small price changes can affect how many customers choose your restaurant.",
        "startingCondition": "Demand reacts more strongly to price changes; reviews start at 4.2/5.",
        "mission": "Find a price that preserves demand and margin.",
        "watch": [
          "Demand",
          "price",
          "profit"
        ]
      },
      "exp_slow_service": {
        "title": "Good food, slow service",
        "body": "Guests are frustrated by waiting, even though they like the food.",
        "startingCondition": "Reviews start at 3.7/5 and capacity is 5% below normal.",
        "mission": "Improve service speed without overspending.",
        "watch": [
          "Waits",
          "reviews",
          "staffing"
        ]
      },
      "exp_inconsistent": {
        "title": "Food quality is inconsistent",
        "body": "Some orders fall short of customers\u2019 expectations, which can harm reviews.",
        "startingCondition": "The model applies a 12% quality-issue share until training becomes active.",
        "mission": "Improve consistency while keeping costs manageable.",
        "watch": [
          "Training",
          "reviews",
          "cash"
        ]
      },
      "exp_low_repeat": {
        "title": "Customers rarely return",
        "body": "You need more repeat visits to maintain awareness and demand over time.",
        "startingCondition": "Popularity decays twice as quickly as normal each week.",
        "mission": "Build repeat business and customer loyalty.",
        "watch": [
          "Popularity",
          "reviews",
          "promotions"
        ]
      }
    },
    "cards": {
      "supplier_delay_warning": {
        "title": "Delivery at risk",
        "body": "Your usual supplier may not deliver as expected. Missing ingredients can mean lost orders.",
        "choices": {
          "Emergency stock": "Buy extra ingredients now; protects available stock but ties up cash.",
          "simplify menu": "Temporarily increase kitchen capacity by simplifying the menu; reviews take a small hit.",
          "sign backup": "Arrange backup supply; lowers delivery risk but adds recurring fees and ingredient costs."
        }
      },
      "supplier_price_hike": {
        "title": "Supplier raises prices",
        "body": "Ingredients may become more expensive. Decide how much price uncertainty you can tolerate.",
        "choices": {
          "Lock price now": "Pay to lock supplier pricing; prevents later price-hike warnings.",
          "absorb": "Avoid an upfront fee, but ingredient costs rise.",
          "switch": "Try a different supplier; no upfront fee, but supplier trust falls."
        }
      },
      "backup_supplier_offer": {
        "title": "A backup supplier is available",
        "body": "An alternative supplier can reduce delivery risk, but reliability comes at a cost.",
        "choices": {
          "Sign": "Arrange backup supply; lower delay risk in exchange for recurring fees and higher ingredient costs.",
          "decline": "Do not sign; avoid the fee but keep current delivery exposure."
        }
      },
      "supplier_early_payment_demand": {
        "title": "Supplier asks for early payment",
        "body": "Your supplier wants money sooner. Protect your cash without damaging the relationship.",
        "choices": {
          "Pay now": "Pay the response fee now; supplier trust improves, but cash falls.",
          "negotiate": "Avoid immediate spending; supplier trust falls slightly.",
          "reduce order": "Switch to lean purchases; conserve cash but increase shortage risk."
        }
      },
      "spoilage_risk": {
        "title": "Stock may spoil",
        "body": "Ingredients in storage are at risk of going unused. Consider ways to reduce excess stock.",
        "choices": {
          "Discount": "Use weekday discounts and lower menu prices; may help sell stock, but lowers revenue per meal.",
          "donate": "Donate about one fifth of stock; improves popularity but records the ingredients as waste expense.",
          "hold": "Keep stock; preserve ingredients but remain exposed to spoilage."
        }
      },
      "delivery_substitute_offer": {
        "title": "Alternative delivery available",
        "body": "A substitute shipment can replenish stock but may affect food consistency.",
        "choices": {
          "Accept substitute at small saving": "Buy substitute stock; adds ingredients immediately but reviews take a small hit."
        }
      },
      "staff_absence": {
        "title": "Staff are unavailable",
        "body": "You need to cover missing staff without overloading the rest of the team.",
        "choices": {
          "Cover shifts": "Use existing staff; no immediate fee, but fatigue rises and morale falls.",
          "temp worker": "Hire temporary help; improves capacity but adds hiring and weekly wages.",
          "close early": "Close early; avoid a new fee but temporarily reduce capacity."
        }
      },
      "staff_burnout": {
        "title": "Your team is burning out",
        "body": "Repeatedly operating above capacity can reduce morale and future service capacity.",
        "choices": {
          "Rest day": "Give staff a break; fatigue decreases but capacity temporarily drops.",
          "bonus": "Pay a bonus; morale improves at a cash cost.",
          "ignore": "Do nothing extra; avoid the fee, but morale falls."
        }
      },
      "temp_staff_offer": {
        "title": "Temporary staff available",
        "body": "Extra help can increase capacity for the next few weeks, but costs more.",
        "choices": {
          "Hire temp for 3 weeks": "Hire temporary staff for up to three weeks; capacity improves but payroll rises."
        }
      },
      "training_payoff": {
        "title": "Training is paying off",
        "body": "Your earlier investment in training can help the kitchen handle busy periods.",
        "choices": {
          "Use in rush": "Use the training payoff; temporarily improve capacity without a new fee."
        }
      },
      "weekday_slump": {
        "title": "Quiet weekdays",
        "body": "Demand is weak on weekdays. Consider whether to attract customers or reduce hours.",
        "choices": {
          "Run weekday deal": "Run a weekday deal; lower prices for weekday orders and temporarily attract extra demand.",
          "cut hours": "Reduce staffing by one level if possible; saves wages but reduces capacity."
        }
      },
      "viral_local_mention": {
        "title": "Local attention",
        "body": "A local mention gives you a chance to attract more customers.",
        "choices": {
          "Lean in": "Build on the attention; popularity increases more and demand gets a temporary boost.",
          "stay steady": "Grow more cautiously; popularity increases less without the extra demand boost."
        }
      },
      "promo_success_overload": {
        "title": "The rush is straining service",
        "body": "Demand is putting pressure on kitchen capacity. More orders are only useful if you can serve them.",
        "choices": {
          "Limit orders": "Stop the promotion; reduce demand pressure but give up promotional benefits.",
          "add staff": "Hire temporary staff; improve capacity but add hiring and weekly wages.",
          "push on": "Keep serving at the current pace; no new fee, but reviews take a hit."
        }
      },
      "discount_regret": {
        "title": "Discounts are hurting margins",
        "body": "Customers may expect deals. More orders can mean less profit per order.",
        "choices": {
          "End deal": "Stop the promotion; avoid future weekday discounts but lose promotional demand benefits.",
          "keep": "Keep the discount arrangement; no immediate fee, but current discount exposure continues.",
          "swap to loyalty": "Switch to loyalty stamps; remove the weekday discount and aim to build repeat demand."
        }
      },
      "catering_booking_offer": {
        "title": "Catering opportunity",
        "body": "A future group order offers revenue and a deposit, but requires stock and kitchen time.",
        "choices": {
          "Accept": "Accept the full catering order; collect a deposit now, reserve kitchen capacity next month and risk a refund if unprepared.",
          "negotiate smaller": "Accept a smaller order; collect a smaller deposit and reserve less capacity.",
          "decline": "Decline; preserve capacity but give up the booking revenue."
        }
      },
      "group_booking_walkin": {
        "title": "A group wants to dine now",
        "body": "A group offers extra sales, but accepting may use stock and disrupt regular service.",
        "choices": {
          "Accept group": "Serve up to 20 meals from available unreserved stock; earn sales but use ingredients and temporarily reduce capacity.",
          "decline": "Decline; preserve stock and capacity but forgo the group sales."
        }
      },
      "rival_promo": {
        "title": "A rival is competing on price",
        "body": "A competitor is attracting customers. Consider price changes or differentiation.",
        "choices": {
          "Match": "Cut menu prices by up to five percentage points; may attract customers but reduces earnings per meal.",
          "ignore": "Avoid a price cut; popularity falls.",
          "differentiate": "Differentiate rather than cut prices; popularity improves without changing menu prices."
        }
      },
      "rival_copies_offering": {
        "title": "A rival copies your offer",
        "body": "Another restaurant is competing for the same customers. Decide whether to respond.",
        "choices": {
          "Respond": "Respond to the competing offer; popularity improves without an upfront fee.",
          "hold": "Keep your current approach; popularity falls."
        }
      },
      "price_complaint": {
        "title": "Customers question your prices",
        "body": "Higher prices can improve earnings per meal, but customers may feel the value is worse.",
        "choices": {
          "Hold": "Keep prices unchanged; avoid sacrificing margin but reviews take a small hit.",
          "roll back": "Reset menu prices to baseline; may improve demand but can reduce earnings per order.",
          "explain value": "Explain the value to customers; reviews improve slightly without a price change."
        }
      },
      "cost_rise_notice": {
        "title": "Food costs are rising",
        "body": "Your margin is under pressure. Decide whether to raise prices, change portions or absorb the cost.",
        "choices": {
          "Raise prices": "Increase prices by up to five percentage points; protects earnings per meal but may reduce demand.",
          "shrink portions": "Reduce ingredient cost through smaller portions; reviews take a hit.",
          "absorb": "Keep prices and portions; ingredient costs rise, reducing margin."
        }
      },
      "review_blowup": {
        "title": "Customer feedback is negative",
        "body": "A poor experience can damage your reputation. Decide how to respond.",
        "choices": {
          "Respond": "Respond to the feedback; reviews improve slightly without an upfront fee.",
          "compensate": "Pay compensation; improves reviews more at an immediate cash cost.",
          "ignore": "Ignore the feedback; no immediate fee but popularity falls."
        }
      },
      "loyal_regulars_feedback": {
        "title": "Regular customers speak up",
        "body": "Satisfied customers can help build awareness or repeat visits.",
        "choices": {
          "Ask for a referral": "Ask customers to spread the word; popularity increases more without an upfront fee.",
          "thank only": "Thank the customers; popularity increases slightly."
        }
      },
      "holiday_party_rush": {
        "title": "Holiday party rush",
        "body": "The holiday period brings more potential customers, along with pressure on capacity.",
        "choices": {
          "Take bookings": "Accept more holiday demand; temporarily attracts more customers, which may strain capacity.",
          "cap at capacity": "Focus on managing capacity; temporarily improve throughput rather than stimulate extra demand."
        }
      },
      "january_cash_squeeze": {
        "title": "January cash pressure",
        "body": "Sales are slowing while expenses continue. Decide how to protect available cash.",
        "choices": {
          "Cut hours": "Reduce staffing one level if possible; save wages but reduce capacity.",
          "negotiate": "Negotiate without paying a new fee; supplier trust falls slightly.",
          "use reserve": "Release the cash reserve; more cash becomes spendable but there is less protection against shocks."
        }
      },
      "stock_clearance_choice": {
        "title": "Excess stock after the holidays",
        "body": "Lower demand may leave ingredients unused. Decide how to manage the surplus.",
        "choices": {
          "Special menu": "Run a discounted special; may help move stock but lowers revenue per meal.",
          "donate": "Donate about one fifth of stock; popularity improves but ingredients become waste expense.",
          "hold": "Keep existing stock; preserve it but remain exposed to spoilage."
        }
      },
      "hire_cost_regret": {
        "title": "Temporary staffing costs linger",
        "body": "Extra staff may no longer be needed as demand slows. Review the payroll commitment.",
        "choices": {
          "End temp": "End temporary staffing; stop future temporary wages and lose the extra capacity.",
          "keep": "Keep the current temporary arrangement; preserve its capacity while payroll continues.",
          "retrain": "Reduce fatigue through retraining; no new fee in this event, temporary staffing remains."
        }
      },
      "weekly_cost_check": {
        "title": "Weekly purchasing check",
        "body": "Review the next stock order. This is a routine check, not a new supplier failure.",
        "choices": {
          "Keep purchasing": "Keep the current purchasing plan; no immediate change.",
          "Move to lean purchasing": "Target 85% of expected base demand before extra booking stock; save cash but risk shortages.",
          "Move to standard purchasing": "Target 105% of expected base demand before extra booking stock; more buffer than lean purchasing."
        }
      },
      "service_check": {
        "title": "Service planning check",
        "body": "Review staffing. This is a routine check, not a new staff absence.",
        "choices": {
          "Keep staffing": "Keep the current staffing level; no immediate change.",
          "Add hours": "Increase staffing one level if possible; higher capacity and weekly wages.",
          "Reduce hours": "Reduce staffing one level if possible; lower wages and capacity."
        }
      }
    },
    "openingChoices": {
      "pri_underpriced": {
        "Raise best-seller price": "Raise the modeled overall price by up to five percentage points and improve blended margin; higher prices may reduce demand.",
        "Keep price": "Keep the current menu price and blended cost; margin remains under pressure.",
        "Reduce portion": "Lower ingredient cost slightly; reviews take a small hit."
      },
      "exp_inconsistent": {
        "Retrain staff": "Pay for training now; quality and capacity benefits start next month.",
        "Replace dish": "Use one available unreserved serving as a replacement if possible; reviews improve slightly.",
        "Apologize": "Improve reviews slightly without an upfront cash fee; training is still needed for lasting quality improvement."
      },
      "exp_slow_service": {
        "Adjust staffing": "Increase staffing one level if possible; improves capacity but raises weekly wages.",
        "Simplify menu": "Temporarily boost capacity; reviews take a small hit.",
        "Apologize": "Improve reviews slightly without an upfront fee; underlying capacity stays the same."
      },
      "exp_low_repeat": {
        "Start loyalty stamps": "Switch to loyalty stamps and temporarily boost demand; popularity improves.",
        "Ask for a referral": "Increase popularity without an immediate fee.",
        "Keep current plan": "Keep the current strategy; no direct change, so the underlying repeat-customer issue remains."
      }
    }
  };

  // dist/src/time.js
  var months = ["oct", "nov", "dec", "jan"];
  var vols = ["steady", "variable", "unpredictable"];
  function currentDay(s) {
    return (s.week - 1) * 7 + s.day;
  }

  // dist/src/rng.js
  var hash = (x) => {
    let h = 2166136261;
    for (const c of x)
      h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    return h >>> 0;
  };
  function draw(s, key) {
    const i = I(s);
    let t = hash(`${s.seed}:${key}`) + Math.imul((i.streams[key] ?? 0) + 1, 1831565813) | 0;
    i.streams[key] = (i.streams[key] ?? 0) + 1;
    s.rngCursor++;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }

  // dist/src/player-content.js
  var briefs = playerGuidance.briefings;
  var cards = playerGuidance.cards;
  var openings = playerGuidance.openingChoices;
  var briefing = (id) => briefs[id];
  var eventCopy = (id) => cards[id];
  function tradeoff(s, templateId, label, isOpening, id) {
    if (id === "hold")
      return "Keep the current plan. No direct change or new fee from this response; existing risks and costs remain.";
    return (isOpening ? openings[s.setup.situationId]?.[label] : void 0) ?? cards[templateId]?.choices[label] ?? "Keep operating under the current plan.";
  }
  var goalHelp = { cash_stability: "Keep cash above $2,000 throughout the season and avoid negative month-end balances.", service_quality: "Aim for average waits of 15 minutes or less and reviews at least 0.3 stars above the start.", controlled_growth: "Gain at least 15 popularity points while keeping average workload at or below 105% of capacity.", reduce_waste: "Keep waste at or below 6% of purchased and starting stock; avoid losing more than 0.1 review stars.", better_reviews: "Improve reviews by at least 0.5 stars over the season." };
  var constraintHelp = { cash: "Watch available cash before spending. This selection is a focus, not an extra hard spending rule.", kitchen_capacity: "Watch demand versus the number of meals the kitchen can prepare.", staff: "Watch morale, wages and available staffing.", supplier_reliability: "Watch delivery risk and whether you have enough ingredients.", customer_awareness: "Watch popularity and demand; good reviews alone may not bring enough customers." };
  var volatilityHelp = { steady: "Smaller demand swings and fewer surprise decisions.", variable: "Moderate demand swings and more surprise decisions.", unpredictable: "Larger demand swings and more surprise decisions; forecasts are less reliable." };
  var glossary = { cash: "Money available in the bank. Buying stock reduces cash immediately, even before the stock becomes an expense.", profitMonth: "Sales earned this month minus expenses recognized this month. Profit is not the same as cash.", profitSeason: "Total recognized profit across the campaign.", stockServings: "Ingredients on hand expressed as meals you can prepare. Some may be reserved for catering.", staffMorale: "How the staff are coping, from 0 to 100. Overloading the team can lower morale.", supplierTrust: "Supplier relationship indicator, from 0 to 100. Delivery risk also depends on the scenario, volatility and backup supply.", popularity: "How well known your restaurant is, from 0 to 100. Higher popularity generally raises demand.", reviews: "Customer rating from 1 to 5 stars, affected by waiting, stock shortages, quality and price fairness.", avgWaitMinutes: "Average modeled customer wait across the season so far, not just the latest week.", wastePct: "Cumulative discarded or spoiled stock as a percentage of starting stock and purchases.", utilization: "Expected customer workload divided by service capacity. Above 100% means demand exceeds capacity; busy days can exceed capacity even when the weekly average looks safe.", cashReserve: "Cash you set aside from discretionary purchases. It is not a separate expense and does not prevent mandatory wages or rent." };
  function context(s, id) {
    const m = s.metrics, i = s.internal, p = s.plan;
    const base = `Cash $${m.cash.toLocaleString("en-US")}; reviews ${m.reviews.toFixed(1)}/5.`;
    let specific = "";
    if (/supplier|delivery/.test(id))
      specific = `Supplier trust ${m.supplierTrust}/100; ${m.stockServings} servings in stock; backup ${i.backup ? "active" : "not active"}.`;
    else if (/spoilage|stock|cost_check/.test(id))
      specific = `${m.stockServings} servings in stock; cumulative waste ${m.wastePct}%.`;
    else if (/staff|service|overload|rush|training/.test(id))
      specific = `Staffing ${p?.staffingHours ?? 3}/5; morale ${m.staffMorale}/100; season-average wait ${m.avgWaitMinutes} min.`;
    else if (/price|cost|discount|rival/.test(id))
      specific = `Current menu price adjustment ${p?.priceAdjustPct ?? 0}%; popularity ${Math.round(m.popularity)}/100.`;
    else if (/catering|booking/.test(id))
      specific = `${m.stockServings} servings in stock; staffing ${p?.staffingHours ?? 3}/5; ${s.commitments.filter((c) => c.status === "open").length} open commitments.`;
    else if (/cash/.test(id))
      specific = `Cash reserve $${p?.cashReserve ?? 0}; spendable cash $${Math.max(0, m.cash - (p?.cashReserve ?? 0))}.`;
    else
      specific = `Popularity ${Math.round(m.popularity)}/100; season-average wait ${m.avgWaitMinutes} min.`;
    return `${specific} ${base}`;
  }
  var planningHelp = { purchasing: { lean: `Buy toward ${b.cover[0] * 100}% of expected base weekly demand. Less cash tied up; greater shortage risk.`, standard: `Buy toward ${b.cover[1] * 100}% of expected base weekly demand. Small buffer; a rush can still exceed stock.`, stock_up: `Buy toward ${b.cover[2] * 100}% of expected base weekly demand. More buffer; more cash tied up and spoilage risk.` }, staffingHours: "Higher levels increase kitchen capacity and weekly wages. Peak-day capacity matters more than weekly averages.", training: `Costs $${b.trainingCost} now; capacity and quality benefits begin in a later month.`, backupSupplier: `Reduces delivery delay risk, costs $${b.backupFee} per month and raises ingredient unit cost by ${Math.round((b.backupCostMultiplier - 1) * 100)}%. Once arranged, it stays active.`, priceAdjustPct: "Changes the base menu price. Higher prices may reduce demand and reviews; lower prices reduce sales earned per meal.", promotion: { none: "No paid promotion.", weekday_deal: "Attract weekday demand but discount weekday orders by 10%.", loyalty_stamp: "Build demand gradually during the month.", local_ads: "Increase demand and awareness; make sure kitchen capacity and stock can keep up." }, promotionBudget: "Spent upfront for a selected promotion. Demand lift reaches its modeled maximum at $1,000; higher spend does not increase the lift.", cashReserve: glossary.cashReserve };

  // dist/src/state.js
  var goals = ["cash_stability", "service_quality", "controlled_growth", "reduce_waste", "better_reviews"];
  var constraints = ["cash", "kitchen_capacity", "staff", "supplier_reliability", "customer_awareness"];
  var skins = ["food_truck", "small_restaurant", "large_restaurant"];
  var copy = (x) => JSON.parse(JSON.stringify(x));
  var ok = (value) => ({ ok: true, value });
  var err = (code, message) => ({ ok: false, error: { code, message } });
  var wrong = () => err("WRONG_PHASE", "Action unavailable in this phase");
  var clamp = (x, a = 0, z = 100) => Math.max(a, Math.min(z, x));
  var I = (s) => s.internal;
  var options = (a) => a.map((id) => ({ id, label: id.replaceAll("_", " ") }));
  var catalog = { contractVersion: "1.0.0", situations: situations.map(({ id, challenge, title, summary, keywords, startingHighlights }) => ({ id, challenge, title: briefing(id).title, summary: briefing(id).body, keywords, startingHighlights: [briefing(id).startingCondition, briefing(id).mission] })), challenges: options([...new Set(situations.map((x) => x.challenge))]).map((x) => ({ ...x, keywords: x.label.split(" ") })), goals: options(goals).map((x) => ({ ...x, help: goalHelp[x.id] })), constraints: options(constraints).map((x) => ({ ...x, help: constraintHelp[x.id] })), volatilities: options(vols).map((x) => ({ ...x, help: volatilityHelp[x.id] })), scoringWeights: b.scoreWeights };
  function create(setup) {
    if (!setup || setup.contractVersion !== "1.0.0" || !situations.some((x) => x.id === setup.situationId && x.challenge === setup.challenge) || !vols.includes(setup.volatility) || !goals.includes(setup.goal) || !constraints.includes(setup.constraint) || !skins.includes(setup.skin) || typeof setup.cuisineLabel !== "string" || setup.seed !== void 0 && (!Number.isInteger(setup.seed) || setup.seed < 0 || setup.seed > 4294967295))
      return err("INVALID_SETUP", "Invalid scenario");
    const seed = setup.seed ?? hash(JSON.stringify([setup.contractVersion, setup.situationId, setup.challenge, setup.goal, setup.constraint, setup.volatility]));
    const m = { cash: b.cash, popularity: 50, reviews: 4, profitMonth: 0, profitSeason: 0, stockServings: 0, staffMorale: 70, supplierTrust: 70, avgWaitMinutes: 0, wastePct: 0 };
    const id = setup.situationId;
    if (id === "sup_unreliable")
      m.supplierTrust = 45;
    if (id === "sup_spoilage") {
      m.cash -= 2500;
      m.stockServings = 714;
    }
    if (id === "pro_discount_habit")
      m.popularity = 60;
    if (id === "pro_unknown") {
      m.popularity = 25;
      m.reviews = 4.5;
    }
    if (id === "sta_turnover")
      m.staffMorale = 40;
    if (id === "pri_sensitive")
      m.reviews = 4.2;
    if (id === "exp_slow_service")
      m.reviews = 3.7;
    const internal = { start: copy(m), monthStart: copy(m), queue: 0, fatigue: 0, training: false, count: 0, days: 0, waits: 0, waste: 0, bought: 0, used: 0, initialStock: m.stockServings, shock: 0, crisis: false, minCash: m.cash, util: 0, streams: {}, seen: [], backup: false, costFactor: id === "pri_cost_rise" ? 0.39 : id === "pri_underpriced" ? 0.35 + 0.3 * 0.65 * 0.55 : b.cost, capacityFactor: id === "sta_peak_slow" ? 0.9 : id === "exp_slow_service" ? 0.95 : 1, demandFactor: 1, wageFactor: id === "sta_turnover" ? 1.05 : 1, quality: id === "exp_inconsistent" ? 0.12 : 0, weekWait: 0, weekStockouts: 0, weekUtil: 0, monthEvents: 0, remainder: 0, delay: false, tempUntil: 0, fixedPrice: false, discount: id === "pro_discount_habit", inventoryValue: id === "sup_spoilage" ? 3500 : 0, trainingMonth: -1, arrivalHistory: [], demandHistory: [], weeklyUtil: [], weeklyReviews: [m.reviews], capacityUntil: 0, capacityBoost: 0, promoUntil: 0, adjustmentUsed: [], eventTimes: {}, positiveEvents: 0, eventCount: 0, eventOccurrences: {}, cateringReserved: 0, deliveredWeek: false };
    return ok({ contractVersion: "1.0.0", campaignId: `c_${seed.toString(16)}`, runNumber: 1, setup: copy(setup), seed, rngCursor: 0, month: "oct", week: 1, day: 1, phase: "forecast", metrics: m, commitments: [], ledger: [], decisionHistory: [], availableAdjustments: [], monthReviews: [], internal });
  }

  // dist/src/ledger.js
  function ledger(s, kind, cash, profit, cause) {
    cash = Math.round(cash) || 0;
    profit = Math.round(profit) || 0;
    s.ledger.push({ id: `l${s.ledger.length + 1}`, month: s.month, week: s.week, day: s.day, kind, cashDelta: cash, profitDelta: profit, cause });
    s.metrics.cash += cash;
    s.metrics.profitMonth += profit;
    s.metrics.profitSeason += profit;
    I(s).minCash = Math.min(I(s).minCash, s.metrics.cash);
  }
  var spend = (s) => Math.max(0, s.metrics.cash - (s.plan?.cashReserve ?? 0));

  // dist/src/reputation.js
  function activeTraining(s) {
    return I(s).training && months.indexOf(s.month) > I(s).trainingMonth;
  }
  function revChange(s, x) {
    s.metrics.reviews = Math.round(clamp(s.metrics.reviews + x, 1, 5) * 10) / 10;
  }
  function popChange(s, x) {
    s.metrics.popularity = clamp(s.metrics.popularity + x);
  }
  function updateWeeklyReputation(s) {
    const i = I(s), m = s.metrics, p = s.plan;
    const satisfaction = b.satisfactionBase - b.waitPenalty * Math.max(0, i.weekWait / 7 - b.goalThresholds.wait) - b.stockoutPenalty * i.weekStockouts / 7 - b.qualityPenalty * (activeTraining(s) ? 0 : i.quality) + (activeTraining(s) ? b.trainingReviewBonus : 0) - b.highPricePenalty * Math.max(0, p.priceAdjustPct - b.fairPriceThreshold) + b.discountFairness * Math.max(0, -p.priceAdjustPct);
    m.reviews = Math.round(clamp(m.reviews + b.reviewSmoothing * (satisfaction - m.reviews), 1, 5) * 10) / 10;
    ledger(s, "event", 0, 0, `Weekly service: wait ${Math.round(i.weekWait / 7)} minutes, stockouts ${i.weekStockouts} days, reviews ${m.reviews}`);
    i.weeklyReviews.push(m.reviews);
    i.weeklyUtil.push(i.weekUtil / 7);
    m.popularity = clamp(m.popularity + (p.promotion === "none" ? 0 : b.promoWeeklyPopularity * Math.min(1, p.promotionBudget / b.promoFullBudget)) + b.popularityReviewFactor * (m.reviews - b.popularityReviewNeutral) / b.popularityReviewScale - (s.setup.situationId === "exp_low_repeat" ? 2 * b.popularityDecay : b.popularityDecay));
    m.staffMorale = clamp(m.staffMorale + (i.weekUtil / 7 > b.utilisationThreshold ? -b.moralePenalty : p.staffingHours >= 4 && i.weekUtil / 7 < b.moraleBonusUtilisation ? b.moraleBonus : 0));
    m.supplierTrust = clamp(m.supplierTrust + (i.delay ? 0 : b.trustGain));
    i.fatigue = clamp(i.fatigue + (i.weekUtil / 7 > b.utilisationThreshold ? b.fatigueChange : -b.fatigueChange), 0, 1);
  }

  // dist/src/inventory.js
  var cost = (s) => b.ticket * I(s).costFactor * (I(s).backup ? b.backupCostMultiplier : 1);
  function buy(s, n, cause = "Stock purchase", budget = spend(s)) {
    const i = I(s);
    const limit = Math.min(spend(s), budget), unitCost = cost(s);
    n = Math.max(0, Math.min(Math.round(n), Math.floor((limit + 0.5) / unitCost)));
    while (n > 0 && Math.round(n * unitCost) > limit)
      n--;
    const amount = Math.round(n * unitCost);
    s.metrics.stockServings += n;
    i.bought += n;
    i.inventoryValue += amount;
    ledger(s, "ingredients_bought", -amount, 0, cause);
    return amount;
  }
  function consume(s, n, waste = false, cause = waste ? "Spoilage" : "Ingredients served") {
    const i = I(s);
    n = Math.min(s.metrics.stockServings, Math.max(0, Math.round(n)));
    const amount = s.metrics.stockServings ? Math.round(i.inventoryValue * n / s.metrics.stockServings) : 0;
    i.inventoryValue -= amount;
    s.metrics.stockServings -= n;
    if (waste)
      i.waste += n;
    else
      i.used += n;
    ledger(s, waste ? "waste" : "ingredients_used", 0, -amount, cause);
  }

  // dist/src/events/templates.js
  var positiveIds = ["backup_supplier_offer", "delivery_substitute_offer", "temp_staff_offer", "training_payoff", "viral_local_mention", "catering_booking_offer", "group_booking_walkin", "loyal_regulars_feedback"];
  function goalRelevant(s, id) {
    return { cash_stability: /supplier|price|cost|cash|discount/, service_quality: /staff|training|overload|review/, controlled_growth: /promo|viral|rival|booking/, reduce_waste: /spoilage|stock|supplier/, better_reviews: /review|regulars|training|quality/ }[s.setup.goal].test(id);
  }

  // dist/src/demand.js
  function demand(s) {
    const p = s.plan, i = I(s);
    return b.demand * b.season[months.indexOf(s.month)][s.week - 1] * Math.pow(1 + (p?.priceAdjustPct ?? 0) / 100, s.setup.situationId === "pri_sensitive" ? -b.sensitiveElasticity : -b.priceElasticity) * (b.popularityBase + b.popularityMultiplier * s.metrics.popularity / 100) * i.demandFactor;
  }

  // dist/src/events/eligibility.js
  function eligible(s, id) {
    const i = I(s), m = s.metrics, p = s.plan, avg = i.weekUtil / Math.max(1, s.day), last = i.weeklyReviews.at(-3) ?? i.start.reviews;
    return !!{ supplier_delay_warning: ["oct", "nov", "dec"].includes(s.month) && m.supplierTrust < 65 && !i.backup, supplier_price_hike: ["nov", "dec"].includes(s.month) && !i.fixedPrice, backup_supplier_offer: i.seen.includes("supplier_delay_warning") && !i.backup, supplier_early_payment_demand: m.cash < 4e3 && (p.purchasing === "stock_up" || s.commitments.some((c) => c.status === "open" && c.kind === "supplier_contract")), spoilage_risk: m.stockServings > demand(s) * 1.3 && avg < 0.85, delivery_substitute_offer: i.delay, staff_absence: m.staffMorale < 50, staff_burnout: i.weeklyUtil.slice(-2).length === 2 && i.weeklyUtil.slice(-2).every((x) => x > 1.05), temp_staff_offer: s.month === "dec" || i.seen.includes("staff_absence") || i.seen.includes("staff_burnout"), training_payoff: i.trainingMonth === 0 && s.month === "dec", weekday_slump: s.day <= 4 && avg < 0.6, viral_local_mention: true, promo_success_overload: p.promotion !== "none" && avg > 1.1, discount_regret: i.discount || p.promotion === "weekday_deal" && p.promotionBudget > 0, catering_booking_offer: ["nov", "dec"].includes(s.month), group_booking_walkin: s.day >= 5, rival_promo: p.priceAdjustPct > 0, rival_copies_offering: p.promotion === "loyalty_stamp" || p.priceAdjustPct > 8, price_complaint: p.priceAdjustPct > 8 && m.reviews < i.monthStart.reviews, cost_rise_notice: i.costFactor > b.cost && !i.fixedPrice, review_blowup: last - m.reviews >= 0.3 - 1e-9, loyal_regulars_feedback: m.reviews >= 4.3, holiday_party_rush: s.month === "dec" && [2, 3].includes(s.week), january_cash_squeeze: s.month === "jan" && m.cash < 4e3 && s.commitments.some((c) => c.status === "open"), stock_clearance_choice: s.month === "jan" && m.stockServings > demand(s), hire_cost_regret: s.month === "jan" && i.tempUntil > i.days, weekly_cost_check: i.days >= 2, service_check: i.days >= 2 }[id];
  }

  // dist/src/events/quotes.js
  function quoteChoice(s, id, label) {
    const l = label.toLowerCase(), v = vols.indexOf(s.setup.volatility), i = I(s);
    let units = 0, charge = 0, hint = "No immediate cash cost", reason;
    if (/emergency stock/.test(l))
      units = Math.floor(b.eventCosts.emergencyStock * b.eventImpact[v] / cost(s));
    else if (id === "delivery_substitute_offer" && /accept substitute/.test(l))
      units = Math.ceil(demand({ ...s, week: Math.floor((i.days - 1) % 28 / 7) + 1 }) * b.eventCosts.substituteCover);
    else if (/sign|lock price|bonus|compensate|pay now|hire|add staff|temp worker/.test(l))
      charge = b.eventCosts.standardResponse;
    else if (/retrain staff/.test(l))
      charge = b.trainingCost;
    if (units > 0)
      charge = Math.round(units * cost(s));
    if (id === "supplier_delay_warning" && /sign/.test(l) && s.setup.situationId === "sup_single" && s.month === "oct" && !i.backup)
      reason = "Backup supplier is not available yet";
    if (/hire|add staff|temp worker/.test(l) && i.tempUntil > i.days)
      reason = "Temporary staff already active";
    if (charge > spend(s))
      reason = "Not enough spendable cash";
    if (charge)
      hint = `Costs $${charge} now`;
    const details = units > 0 ? `Adds ${units} servings to inventory.` : /hire|add staff|temp worker/.test(l) ? `Extra staffing for up to 3 weeks; $${b.tempWeeklyWages} per week.` : /sign/.test(l) ? `Backup supply reduces delivery risk; recurring monthly fee $${b.backupFee}.` : /retrain staff/.test(l) ? "Training improves capacity and quality after this month." : id === "catering_booking_offer" && /accept|negotiate/.test(l) ? `Deposit now, kitchen capacity reserved next month; balance on delivery.` : void 0;
    return { charge, units, hint, details, enabled: !reason, reason };
  }

  // dist/src/events/director.js
  function card(s) {
    const i = I(s), v = vols.indexOf(s.setup.volatility), day = currentDay(s);
    if (i.monthEvents >= v + 2)
      return;
    const situation = situations.find((x) => x.id === s.setup.situationId);
    const openingId = situation.openingTemplateId;
    const isOpening = s.month === "oct" && i.monthEvents === 0 && day === situation.openingDay;
    let id;
    if (isOpening) {
      id = openingId;
      if (id === "supplier_delay_warning" && i.backup)
        id = void 0;
      if (id === "supplier_price_hike" && i.fixedPrice)
        id = void 0;
    } else if (!(s.month === "oct" && day <= situation.openingDay) && day >= [8, 4, 2][v] && day % [10, 7, 5][v] === 0) {
      const pool = events.filter((e2) => eligible(s, e2.id) && (i.eventOccurrences[e2.id] ?? 0) < (e2.id === "supplier_delay_warning" ? 3 : 28) && (i.eventTimes[e2.id] === void 0 || i.days - i.eventTimes[e2.id] >= (["weekly_cost_check", "service_check"].includes(e2.id) ? 7 : 42)) && (!i.seen.includes(e2.id) || ["viral_local_mention", "group_booking_walkin", "supplier_delay_warning", "weekly_cost_check", "service_check"].includes(e2.id)));
      const pos = pool.filter((e2) => positiveIds.includes(e2.id)), neg = pool.filter((e2) => !positiveIds.includes(e2.id) && !["weekly_cost_check", "service_check"].includes(e2.id)), neutral = pool.filter((e2) => ["weekly_cost_check", "service_check"].includes(e2.id));
      if (!pool.length)
        return;
      const drawValue = draw(s, "events");
      const target = b.positiveShare[v];
      const choosePositive = drawValue < target;
      const preferred = choosePositive ? pos : neg;
      const chosen = preferred.length ? preferred : neutral.length ? neutral : pool;
      const frac = choosePositive ? drawValue / target : (drawValue - target) / (1 - target);
      if (chosen.length) {
        const weights = chosen.map((e2) => (e2.id === openingId ? 2 : 1) * (goalRelevant(s, e2.id) ? 1.5 : 1) * (i.seen.includes(e2.id) ? 0.5 : 1));
        let position = frac * weights.reduce((a, b2) => a + b2, 0);
        for (let k = 0; k < chosen.length; k++) {
          position -= weights[k];
          if (position <= 0 || k === chosen.length - 1) {
            id = chosen[k].id;
            break;
          }
        }
      }
    }
    if (!id)
      return;
    if (isOpening)
      draw(s, "events");
    const e = events.find((x) => x.id === id);
    if (!e)
      return;
    const labels = isOpening && situation.openingChoices.length ? situation.openingChoices : e.choices;
    const choices = labels.map((label, k) => {
      const q = quoteChoice(s, id, label);
      return { id: `choice_${k}`, label, detail: tradeoff(s, id, label, isOpening, `choice_${k}`), hints: [q.hint, ...q.details ? [q.details] : []], enabled: q.enabled, ...q.reason ? { disabledReason: q.reason } : {} };
    });
    choices.push({ id: "hold", label: "Keep current plan", detail: tradeoff(s, id, "Keep current plan", isOpening, "hold"), hints: ["No immediate cash cost"], enabled: true });
    s.availableAdjustments = [];
    s.pendingDecision = { eventId: `e${i.days}_${id}`, templateId: id, title: isOpening ? briefing(s.setup.situationId).title : eventCopy(id).title, body: isOpening ? `${situation.opening}. ${briefing(s.setup.situationId).body}` : eventCopy(id).body, whyNow: `${isOpening ? "Opening situation. " : ""}${context(s, id)}`, urgency: "important", choices };
    i.seen.push(id);
    i.eventTimes[id] = i.days;
    i.monthEvents++;
    i.eventCount++;
    i.eventOccurrences[id] = (i.eventOccurrences[id] ?? 0) + 1;
    i.positiveEvents += Number(positiveIds.includes(id));
    s.phase = "awaiting_choice";
  }

  // dist/src/capacity.js
  function dailyCapacity(s) {
    const i = I(s), p = s.plan;
    return Math.max(1, Math.floor(b.capacity / 7 * b.capacityFactors[p.staffingHours - 1] * i.capacityFactor * (1 - b.fatigueCapacityFactor * i.fatigue) * (activeTraining(s) ? b.trainingCapacityMultiplier : 1) * (i.tempUntil > i.days ? b.tempCapacityMultiplier : 1) * (i.capacityUntil > i.days ? 1 + i.capacityBoost : 1) * (1 - Math.min(0.5, s.commitments.filter((c) => c.kind === "catering_booking" && c.status === "open" && c.dueMonth === s.month && c.dueWeek === s.week).reduce((a, c) => a + c.capacityImpactPct / 100, 0)))));
  }

  // dist/src/finance.js
  function recordOrderRevenue(s, served) {
    const p = s.plan;
    ledger(s, "revenue", served * b.ticket * (1 + p.priceAdjustPct / 100) * (p.promotion === "weekday_deal" && s.day <= 4 ? 1 - b.weekdayDealDiscount : 1), served * b.ticket * (1 + p.priceAdjustPct / 100) * (p.promotion === "weekday_deal" && s.day <= 4 ? 1 - b.weekdayDealDiscount : 1), "Customer orders");
  }
  function chargeWeeklyCosts(s) {
    const i = I(s), p = s.plan, m = s.metrics;
    ledger(s, "wages", -b.wages * b.wageFactors[p.staffingHours - 1] * i.wageFactor, -b.wages * b.wageFactors[p.staffingHours - 1] * i.wageFactor, "Weekly wages");
    if (i.tempUntil >= i.days)
      ledger(s, "wages", -b.tempWeeklyWages, -b.tempWeeklyWages, "Temporary staff wages");
    if (s.week === 1)
      ledger(s, "rent", -b.rent, -b.rent, "Monthly rent");
    ledger(s, "other", -b.fixed / 4, -b.fixed / 4, "Other fixed costs");
    if (m.cash < 0)
      ledger(s, "other", -b.overdraftFee, -b.overdraftFee, "Overdraft fee");
  }

  // dist/src/scenes.js
  function step(s) {
    const i = I(s), m = s.metrics, p = s.plan, v = vols.indexOf(s.setup.volatility);
    if (s.day === 1) {
      const u = Math.max(1e-12, draw(s, "demand"));
      i.shock = clamp(Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * draw(s, "demand")) * b.sigma[v], -2.5 * b.sigma[v], 2.5 * b.sigma[v]);
      i.delay = draw(s, "supplier") < (s.setup.situationId === "sup_unreliable" ? b.supplierDelay[1] : b.supplierDelay[0]) * b.supplierVolatility[v] * (i.backup ? b.backupDelayMultiplier : 1);
      i.cateringReserved = 0;
      i.deliveredWeek = false;
      const due = s.commitments.filter((c) => c.status === "open" && c.kind === "catering_booking" && c.dueMonth === s.month && c.dueWeek === s.week);
      const cateringStock = due.reduce((a, c) => a + Math.round(c.capacityImpactPct * b.capacity / 100), 0);
      if (!i.delay)
        buy(s, demand(s) * b.cover[["lean", "standard", "stock_up"].indexOf(p.purchasing)] + cateringStock - m.stockServings);
      i.cateringReserved = Math.min(cateringStock, m.stockServings);
      i.weekWait = 0;
      i.weekStockouts = 0;
      i.weekUtil = 0;
    }
    i.demandHistory.push(demand(s) * (1 + i.shock));
    let promo = p.promotion === "local_ads" ? b.localAdsLift : p.promotion === "loyalty_stamp" ? b.loyaltyLift[s.week - 1] : p.promotion === "weekday_deal" && s.day <= 4 ? b.weekdayDealLift : 0;
    let weight = b.days[s.day - 1];
    if (s.setup.situationId === "sta_weekend")
      weight *= s.day >= 5 ? 1.2 : (1 - 0.57 * 1.2) / 0.43;
    const raw = demand(s) * weight * (1 + i.shock) * (1 + promo * Math.min(1, p.promotionBudget / b.promoFullBudget) * (s.setup.situationId === "pro_discount_habit" ? 1.2 : 1) + (i.promoUntil > i.days ? 0.1 : 0)) * (s.setup.situationId === "pro_quiet_weekdays" && s.day <= 4 ? 0.75 : 1) + i.remainder;
    const arrivals = Math.floor(raw);
    i.arrivalHistory.push(arrivals);
    i.remainder = raw - arrivals;
    const load = arrivals + i.queue;
    const cap = dailyCapacity(s);
    const served = Math.min(load, cap, Math.max(0, m.stockServings - i.cateringReserved)), unserved = load - served;
    const walk = Math.max(Math.round(unserved * b.walkAwayShare), unserved - b.queueLimit);
    i.queue = unserved - walk;
    const util = load / cap, wait = Math.round(b.baseWait + b.waitFactor * Math.max(0, util - b.waitThreshold) ** b.waitExponent);
    i.weekUtil += util;
    i.util += util;
    i.weekWait += wait;
    i.waits += wait;
    i.days++;
    i.weekStockouts += Number(m.stockServings - i.cateringReserved < load);
    recordOrderRevenue(s, served);
    consume(s, served);
    m.avgWaitMinutes = Math.round(i.waits / i.days);
    const snap = { month: s.month, week: s.week, day: s.day, arrivalGroups: Math.min(12, Math.ceil(arrivals / 5)), queueLength: i.queue, waitMinutes: wait, occupiedSlots: Math.min(12, Math.ceil(served / 6)), totalSlots: 12, unavailableDishes: m.stockServings === 0 ? ["Daily special"] : [], backlogStations: util > 1 ? ["cooking"] : [], departures: [{ reaction: "happy", count: served }, { reaction: "left_waiting", count: walk }] };
    if (s.day === 7) {
      for (const c of s.commitments.filter((c2) => c2.status === "open" && c2.dueMonth === s.month && c2.dueWeek === s.week)) {
        if (c.kind === "catering_booking") {
          const need = Math.round(c.capacityImpactPct * b.capacity / 100);
          c.status = i.cateringReserved >= need && p.staffingHours >= 3 ? "met" : "failed";
          if (c.status === "met") {
            consume(s, need, false, "Catering ingredients");
            i.cateringReserved -= need;
            ledger(s, "revenue", c.cashImpact - Math.round(c.cashImpact * 0.25), c.cashImpact, c.title);
          } else {
            revChange(s, -0.3);
            m.supplierTrust = clamp(m.supplierTrust - 5);
            ledger(s, "event", -Math.round(c.cashImpact * 0.25), 0, "Refund catering deposit");
          }
        } else
          c.status = "met";
      }
      i.cateringReserved = 0;
      const spoiled = Math.round(m.stockServings * b.spoilageRate * b.perishableShare);
      consume(s, spoiled, true);
      m.wastePct = Math.round(100 * i.waste / Math.max(1, i.bought + i.initialStock));
      chargeWeeklyCosts(s);
      updateWeeklyReputation(s);
    }
    return snap;
  }

  // dist/src/explanations.js
  function review(s) {
    const i = I(s), m = s.metrics, entries = s.ledger.filter((x) => x.month === s.month);
    const explanations = ["cash", "profit"].map((metric) => {
      const key = metric === "cash" ? "cashDelta" : "profitDelta";
      const groups = /* @__PURE__ */ new Map();
      for (const e of entries)
        if (e[key])
          groups.set(e.cause, [...groups.get(e.cause) ?? [], e]);
      const causes = [...groups].map(([label, es]) => ({ label, amount: es.reduce((a, e) => a + e[key], 0), ledgerIds: es.map((e) => e.id) })).sort((a, b2) => Math.abs(b2.amount) - Math.abs(a.amount)).slice(0, 3);
      return { id: `${s.month}_${metric}`, metric, summary: `${metric === "cash" ? "Cash" : "Profit"} ${metric === "cash" ? m.cash - i.monthStart.cash >= 0 ? "rose" : "fell" : m.profitMonth >= 0 ? "was positive" : "was negative"} by $${Math.abs(metric === "cash" ? m.cash - i.monthStart.cash : m.profitMonth)}${causes.length ? " mainly reflecting " + causes.map((c) => c.label).join(", ") : ""}.`, causes };
    });
    for (const [metric, before, after, filter] of [
      ["reviews", i.monthStart.reviews, m.reviews, (e) => e.cause.startsWith("Weekly service:")],
      ["popularity", i.monthStart.popularity, m.popularity, (e) => e.kind === "promotion" || e.cause.startsWith("Weekly service:") || e.cause.startsWith("Decision:")],
      ["waste", i.monthStart.wastePct, m.wastePct, (e) => e.kind === "waste"],
      ["wait", i.monthStart.avgWaitMinutes, m.avgWaitMinutes, (e) => e.cause.startsWith("Weekly service:")]
    ]) {
      if (before === after)
        continue;
      const es = entries.filter(filter).slice(-3);
      if (es.length)
        explanations.push({ id: `${s.month}_${metric}`, metric, summary: `${{ reviews: "Customer rating", popularity: "Restaurant awareness", waste: "Cumulative waste share", wait: "Season-average wait time" }[metric]} changed from ${before.toFixed(1)} to ${after.toFixed(1)}${metric === "waste" ? "%" : metric === "wait" ? " minutes" : metric === "reviews" ? " stars" : " points"}. Related recorded activity is shown below; these records are not a counterfactual estimate.`, causes: es.map((e) => ({ label: e.cause, ledgerIds: [e.id] })) });
    }
    s.monthReviews.push({ month: s.month, revenue: entries.filter((e) => e.kind === "revenue").reduce((a, e) => a + e.profitDelta, 0), profit: m.profitMonth, cashStart: i.monthStart.cash, cashEnd: m.cash, popularityStart: i.monthStart.popularity, popularityEnd: m.popularity, reviewsStart: i.monthStart.reviews, reviewsEnd: m.reviews, explanations, carriedForward: copy(s.commitments.filter((c) => c.status === "open")), nextMonthRisks: [...m.cash < 2e3 ? ["Cash is below $2,000. Protect funds for essential stock and bills."] : [], ...m.avgWaitMinutes > 15 ? ["Season-average wait exceeds 15 minutes. Compare busy-day demand with capacity before setting staffing."] : [], ...m.supplierTrust < 65 && !i.backup ? ["Supplier trust is low. A delayed delivery may cause shortages."] : [], ...m.wastePct > 6 ? ["Cumulative waste exceeds 6%. Review stock coverage and remaining ingredients."] : [], ...s.month === "nov" ? ["December is the busiest month. Plan for peak days and any catering commitments."] : s.month === "dec" ? ["January demand slows. Review staffing and stock purchases before paying for excess capacity."] : []] });
    i.crisis || (i.crisis = m.cash < 0);
    s.availableAdjustments = [];
    s.phase = "month_review";
  }

  // dist/src/decision-feedback.js
  function changes(before, after) {
    const a = I(before), z = I(after), p = before.plan, q = after.plan, out = [];
    const add = (label, x, y, unit = "") => {
      if (x !== y)
        out.push({ label, before: x, after: y, unit });
    };
    for (const [k, label, unit] of [["cash", "Cash", "$"], ["profitMonth", "Month profit", "$"], ["stockServings", "Stock", " servings"], ["reviews", "Reviews", " stars"], ["popularity", "Popularity", " points"], ["staffMorale", "Staff morale", " points"], ["supplierTrust", "Supplier trust", " points"]])
      add(label, before.metrics[k], after.metrics[k], unit);
    add("Menu price adjustment", p.priceAdjustPct, q.priceAdjustPct, "%");
    add("Staffing level", p.staffingHours, q.staffingHours, "/5");
    add("Purchasing", p.purchasing, q.purchasing);
    add("Promotion", p.promotion, q.promotion);
    add("Cash reserve", p.cashReserve, q.cashReserve, "$");
    add("Spendable cash", spend(before), spend(after), "$");
    add("Estimated daily kitchen capacity", dailyCapacity(before), dailyCapacity(after), " meals");
    add("Base weekly wages", Math.round(b.wages * b.wageFactors[p.staffingHours - 1] * a.wageFactor), Math.round(b.wages * b.wageFactors[q.staffingHours - 1] * z.wageFactor), "$");
    add("Ingredient cost per serving", Number(cost(before).toFixed(2)), Number(cost(after).toFixed(2)), "$");
    add("Backup supply", a.backup ? "Active" : "Inactive", z.backup ? "Active" : "Inactive");
    add("Training arranged", a.training ? "Yes" : "No", z.training ? "Yes" : "No");
    add("Fixed price agreement", a.fixedPrice ? "Yes" : "No", z.fixedPrice ? "Yes" : "No");
    add("Temporary staffing days remaining", Math.max(0, a.tempUntil - a.days), Math.max(0, z.tempUntil - z.days), " days");
    add("Temporary demand boost days remaining", Math.max(0, a.promoUntil - a.days), Math.max(0, z.promoUntil - z.days), " days");
    add("Fatigue", Math.round(a.fatigue * 100), Math.round(z.fatigue * 100), "%");
    add("Open commitments", before.commitments.filter((c) => c.status === "open").length, after.commitments.filter((c) => c.status === "open").length);
    return out;
  }
  var display = (v, u) => typeof v === "number" ? u === "$" ? `${v < 0 ? "-" : ""}$${Math.abs(v).toLocaleString("en-US")}` : `${Number(v.toFixed(2))}${u}` : v.replaceAll("_", " ");
  function feedback(before, after, detail) {
    const impacts = changes(before, after);
    return `${impacts.length ? impacts.map((x) => `${x.label}: ${display(x.before, x.unit)} \u2192 ${display(x.after, x.unit)}`).join("; ") + "." : "No immediate change to tracked metrics or plan."} ${detail} Future sales, waits and reviews depend on actual demand and operations.`;
  }

  // dist/src/events/effects.js
  function resolveChoice(s, eventId, choiceId) {
    if (s.phase !== "awaiting_choice")
      return wrong();
    const c = s.pendingDecision?.choices.find((c2) => c2.id === choiceId && c2.enabled);
    if (!c || s.pendingDecision?.eventId !== eventId)
      return err("UNKNOWN_CHOICE", "Invalid choice");
    const before = s;
    s = copy(s);
    const d = s.pendingDecision, i = I(s), label = c.label.toLowerCase();
    const quote = quoteChoice(s, d.templateId, c.label), charge = quote.charge;
    if (!quote.enabled)
      return err("UNKNOWN_CHOICE", "Insufficient cash");
    const m = s.metrics, p = s.plan, id = d.templateId;
    let actual = charge;
    if (quote.units > 0) {
      actual = buy(s, quote.units, /emergency stock/.test(label) ? "Emergency stock purchase" : "Substitute delivery", charge);
    } else if (charge)
      ledger(s, "event", -charge, -charge, c.label);
    const impact = b.eventImpact[vols.indexOf(s.setup.volatility)];
    const boost = (x, days = 7) => {
      i.capacityBoost = x * impact;
      i.capacityUntil = i.days + days;
    };
    const hire = () => {
      i.tempUntil = Math.min(112, i.days + b.tempDurationDays);
      const dueDay = i.tempUntil - 1;
      const due = months[Math.floor(dueDay / 28)];
      const dueWeek = Math.floor(dueDay % 28 / 7) + 1;
      for (const c2 of s.commitments)
        if (c2.kind === "hiring" && c2.status === "open")
          c2.status = "cancelled";
      s.commitments.push({ id: `hire_${i.days}`, kind: "hiring", title: "Temporary staff", dueMonth: due, dueWeek, cashImpact: -b.tempWeeklyWages * 3, capacityImpactPct: 0, status: "open" });
    };
    const backup = () => {
      i.backup = true;
      s.commitments.push({ id: `backup_${i.days}`, kind: "supplier_contract", title: "Backup supplier agreement", dueMonth: s.month, dueWeek: s.week, cashImpact: 0, capacityImpactPct: 0, status: "met" });
    };
    if (choiceId !== "hold" && d.whyNow.startsWith("Opening situation.") && s.setup.situationId === "pri_underpriced") {
      if (label === "raise best-seller price") {
        p.priceAdjustPct = Math.min(15, p.priceAdjustPct + 5);
        i.costFactor = b.cost + 0.3 * 0.65 * 0.35;
      } else if (label === "reduce portion") {
        i.costFactor *= 0.97;
        revChange(s, -0.1 * impact);
      }
    } else if (choiceId !== "hold" && d.whyNow.startsWith("Opening situation.") && s.setup.situationId === "exp_inconsistent") {
      if (label === "retrain staff") {
        if (!i.training)
          i.trainingMonth = months.indexOf(s.month);
        i.training = true;
      } else if (label === "replace dish") {
        if (m.stockServings > i.cateringReserved)
          consume(s, 1, true, "Replacement dish");
        revChange(s, 0.1 * impact);
      } else if (label === "apologize")
        revChange(s, 0.1 * impact);
    } else if (choiceId !== "hold" && d.whyNow.startsWith("Opening situation.") && s.setup.situationId === "exp_low_repeat") {
      if (label === "start loyalty stamps") {
        p.promotion = "loyalty_stamp";
        i.promoUntil = i.days + 7;
        popChange(s, 2 * impact);
      } else if (label === "ask for a referral")
        popChange(s, 4 * impact);
    } else if (choiceId !== "hold" && d.whyNow.startsWith("Opening situation.") && s.setup.situationId === "exp_slow_service") {
      if (label === "adjust staffing")
        p.staffingHours = Math.min(5, p.staffingHours + 1);
      else if (label === "simplify menu") {
        boost(0.05);
        revChange(s, -0.1 * impact);
      } else if (label === "apologize")
        revChange(s, 0.1 * impact);
    } else if (choiceId !== "hold")
      switch (id) {
        case "supplier_delay_warning":
          if (/sign/.test(label))
            backup();
          if (/simplify/.test(label)) {
            boost(0.05);
            revChange(s, -0.1 * impact);
          }
          break;
        case "supplier_price_hike":
          if (/lock/.test(label)) {
            i.fixedPrice = true;
            s.commitments.push({ id: `fixed_${i.days}`, kind: "supplier_contract", title: "Fixed price agreement", dueMonth: "jan", dueWeek: 4, cashImpact: 0, capacityImpactPct: 0, status: "open" });
          } else if (/switch/.test(label))
            m.supplierTrust = clamp(m.supplierTrust - 5);
          else
            i.costFactor *= 1.05;
          break;
        case "backup_supplier_offer":
          if (label === "sign")
            backup();
          break;
        case "supplier_early_payment_demand":
          if (label === "pay now")
            m.supplierTrust = clamp(m.supplierTrust + 5);
          else if (label === "negotiate")
            m.supplierTrust = clamp(m.supplierTrust - 2);
          else
            p.purchasing = "lean";
          break;
        case "spoilage_risk":
        case "stock_clearance_choice":
          if (/donate/.test(label)) {
            consume(s, Math.round(m.stockServings * 0.2), true, "Donated excess inventory");
            popChange(s, 2 * impact);
          } else if (/discount|special/.test(label)) {
            p.promotion = "weekday_deal";
            i.promoUntil = i.days + 7;
            p.priceAdjustPct = Math.max(-10, p.priceAdjustPct - 5);
          }
          break;
        case "delivery_substitute_offer":
          revChange(s, -0.1 * impact);
          break;
        case "staff_absence":
          if (/temp/.test(label))
            hire();
          else if (/cover/.test(label)) {
            i.fatigue = clamp(i.fatigue + 0.1, 0, 1);
            m.staffMorale = clamp(m.staffMorale - 5);
          } else
            boost(-0.15);
          break;
        case "staff_burnout":
          if (/rest/.test(label)) {
            boost(-0.1, 2);
            i.fatigue = clamp(i.fatigue - 0.15, 0, 1);
          } else if (/bonus/.test(label))
            m.staffMorale = clamp(m.staffMorale + 10);
          else
            m.staffMorale = clamp(m.staffMorale - 8);
          break;
        case "temp_staff_offer":
          hire();
          break;
        case "training_payoff":
          boost(0.05);
          break;
        case "weekday_slump":
          if (/deal/.test(label)) {
            p.promotion = "weekday_deal";
            i.promoUntil = i.days + 7;
          } else
            p.staffingHours = Math.max(1, p.staffingHours - 1);
          break;
        case "viral_local_mention":
          popChange(s, (/lean/.test(label) ? 5 : 2) * impact);
          if (/lean/.test(label))
            i.promoUntil = i.days + 7;
          break;
        case "promo_success_overload":
          if (/limit/.test(label)) {
            i.promoUntil = 0;
            p.promotion = "none";
          } else if (/add/.test(label))
            hire();
          else
            revChange(s, -0.2 * impact);
          break;
        case "discount_regret":
          if (/end/.test(label)) {
            p.promotion = "none";
            i.discount = false;
          } else if (/loyalty/.test(label)) {
            p.promotion = "loyalty_stamp";
            i.discount = false;
          } else
            i.discount = true;
          break;
        case "catering_booking_offer":
          if (/accept|negotiate smaller/.test(label)) {
            const due = months[Math.min(3, months.indexOf(s.month) + 1)];
            const total = label === "accept" ? 2400 : 1200;
            ledger(s, "event", Math.round(total * 0.25), 0, "Catering deposit");
            s.commitments.push({ id: `booking_${i.days}`, kind: "catering_booking", title: "Catering delivery", dueMonth: due, dueWeek: 2, cashImpact: total, capacityImpactPct: label === "accept" ? 12 : 6, status: "open" });
          }
          break;
        case "group_booking_walkin":
          if (/accept/.test(label)) {
            const n = Math.min(20, m.stockServings - i.cateringReserved);
            if (n > 0) {
              consume(s, n, false, "Group booking ingredients");
              ledger(s, "revenue", n * b.ticket, n * b.ticket, "Group booking");
              boost(-0.1, 2);
            }
          }
          break;
        case "rival_promo":
          if (/match/.test(label))
            p.priceAdjustPct = Math.max(-10, p.priceAdjustPct - 5);
          else if (/differentiate/.test(label))
            popChange(s, 3 * impact);
          else
            popChange(s, -2 * impact);
          break;
        case "rival_copies_offering":
          popChange(s, (label === "respond" ? 2 : -2) * impact);
          break;
        case "price_complaint":
          if (/roll back/.test(label))
            p.priceAdjustPct = 0;
          else
            revChange(s, (/explain/.test(label) ? 0.1 : -0.1) * impact);
          break;
        case "cost_rise_notice":
          if (/raise/.test(label))
            p.priceAdjustPct = Math.min(15, p.priceAdjustPct + 5);
          else if (/shrink/.test(label)) {
            i.costFactor *= 0.97;
            revChange(s, -0.2 * impact);
          } else
            i.costFactor *= 1.03;
          break;
        case "review_blowup":
          if (/compensate|respond/.test(label))
            revChange(s, (/compensate/.test(label) ? 0.2 : 0.1) * impact);
          else
            popChange(s, -3 * impact);
          break;
        case "loyal_regulars_feedback":
          popChange(s, (/referral/.test(label) ? 4 : 1) * impact);
          break;
        case "holiday_party_rush":
          if (/take/.test(label))
            i.promoUntil = i.days + 7;
          else
            boost(0.05);
          break;
        case "january_cash_squeeze":
          if (/cut/.test(label))
            p.staffingHours = Math.max(1, p.staffingHours - 1);
          else if (/reserve/.test(label))
            p.cashReserve = 0;
          else
            m.supplierTrust = clamp(m.supplierTrust - 3);
          break;
        case "weekly_cost_check":
          if (/lean/.test(label))
            p.purchasing = "lean";
          else if (/standard/.test(label))
            p.purchasing = "standard";
          break;
        case "service_check":
          if (/add hours/.test(label))
            p.staffingHours = Math.min(5, p.staffingHours + 1);
          else if (/reduce hours/.test(label))
            p.staffingHours = Math.max(1, p.staffingHours - 1);
          break;
        case "hire_cost_regret":
          if (/end/.test(label)) {
            i.tempUntil = 0;
            for (const c2 of s.commitments)
              if (c2.kind === "hiring" && c2.status === "open")
                c2.status = "cancelled";
          } else if (/retrain/.test(label)) {
            i.fatigue = clamp(i.fatigue - 0.1, 0, 1);
          }
          break;
      }
    ledger(s, "event", 0, 0, `Decision: ${c.label}`);
    s.ledger[s.ledger.length - 1].sourceId = eventId;
    s.decisionHistory.push({ eventId, templateId: d.templateId, month: s.month, week: s.week, choiceId, choiceLabel: c.label, resultSummary: feedback(before, s, tradeoff(before, d.templateId, c.label, d.whyNow.startsWith("Opening situation."), choiceId)) });
    delete s.pendingDecision;
    s.phase = "running";
    return ok(s);
  }

  // dist/src/scoring.js
  function getSeasonResult(s) {
    if (s.phase !== "complete")
      return wrong();
    const i = I(s), m = s.metrics, w = catalog.scoringWeights, revenue = s.monthReviews.reduce((a, r) => a + r.revenue, 0);
    const reviews = clamp(100 * (m.reviews - b.scoreReviewMin) / (b.scoreReviewMax - b.scoreReviewMin)), profit = clamp(100 * m.profitSeason / Math.max(1, revenue) / b.scoreProfitMargin), popularity = clamp(100 * (m.popularity - i.start.popularity + b.scorePopularityOffset) / b.scorePopularityRange);
    const achieved = { cash_stability: !i.crisis && i.minCash >= 2e3, service_quality: m.avgWaitMinutes <= 15 && m.reviews >= i.start.reviews + 0.3, controlled_growth: m.popularity >= i.start.popularity + 15 && i.util / i.days <= 1.05, reduce_waste: m.wastePct <= 6 && m.reviews >= i.start.reviews - 0.1, better_reviews: m.reviews >= i.start.reviews + 0.5 }[s.setup.goal];
    const goal = achieved ? 100 : clamp(100 * { cash_stability: i.crisis ? 0 : clamp(i.minCash / 2e3, 0, 1), service_quality: 0.5 * clamp(15 / Math.max(15, m.avgWaitMinutes), 0, 1) + 0.5 * clamp((m.reviews - i.start.reviews) / 0.3, 0, 1), controlled_growth: 0.5 * clamp((m.popularity - i.start.popularity) / 15, 0, 1) + 0.5 * clamp(1.05 / Math.max(1.05, i.util / i.days), 0, 1), reduce_waste: 0.5 * clamp(6 / Math.max(6, m.wastePct), 0, 1) + 0.5 * clamp((m.reviews - i.start.reviews + 0.2) / 0.1, 0, 1), better_reviews: clamp((m.reviews - i.start.reviews) / 0.5, 0, 1) }[s.setup.goal]), total = Math.min(i.crisis ? b.crisisScoreCap : 100, reviews * w.reviews + profit * w.profit + popularity * w.popularity + goal * w.goal);
    return ok({ campaignId: s.campaignId, runNumber: s.runNumber, seed: s.seed, setup: copy(s.setup), final: copy(m), monthlyProfit: s.monthReviews.map((r) => ({ month: r.month, profit: r.profit, cashEnd: r.cashEnd })), score: { total, reviews, profit, popularity, goal, weights: copy(w), cappedByCashCrisis: i.crisis }, goalOutcome: { achieved, headline: achieved ? "Goal achieved" : "Goal not achieved", details: [s.setup.goal] }, highlights: [...achieved ? [text.highlights.goalAchieved] : [], ...i.crisis ? [text.highlights.cashCrisis] : [], ...s.commitments.some((c) => c.kind === "catering_booking" && c.status === "met") ? [text.highlights.cateringMet] : [], ...s.commitments.some((c) => c.kind === "catering_booking" && c.status === "failed") ? [text.highlights.cateringFailed] : [], text.highlights.retry] });
  }

  // dist/src/schema.js
  function matches(value, s) {
    if (s.const !== void 0 && s.const !== value)
      return false;
    if (s.enum && !s.enum.includes(value))
      return false;
    if (s.type === "object") {
      if (!value || typeof value !== "object" || Array.isArray(value))
        return false;
      const o = value;
      if (s.required?.some((k) => !Object.prototype.hasOwnProperty.call(o, k)))
        return false;
      for (const [k, v] of Object.entries(o)) {
        const p = s.properties?.[k];
        if (!p && s.additionalProperties === false)
          return false;
        if (p && !matches(v, p))
          return false;
      }
    } else if (s.type === "array") {
      if (!Array.isArray(value) || value.length < (s.minItems ?? 0) || value.length > (s.maxItems ?? Infinity))
        return false;
      if (s.items && !value.every((v) => matches(v, s.items)))
        return false;
    } else if (s.type === "integer" || s.type === "number") {
      if (typeof value !== "number" || !Number.isFinite(value) || s.type === "integer" && !Number.isInteger(value) || value < (s.minimum ?? -Infinity) || value > (s.maximum ?? Infinity))
        return false;
    } else if (s.type === "string") {
      if (typeof value !== "string")
        return false;
      if (s.format === "date-time" && !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/i.test(value))
        return false;
    } else if (s.type === "boolean" && typeof value !== "boolean")
      return false;
    return true;
  }

  // dist/src/schemas-data.js
  var SaveFileSchema = { "$schema": "https://json-schema.org/draft/2020-12/schema", "title": "SaveFile", "type": "object", "properties": { "format": { "const": "rushhour-save" }, "contractVersion": { "const": "1.0.0" }, "engineVersion": { "enum": ["1.0.0", "1.0.1"] }, "savedAtIso": { "type": "string", "format": "date-time" }, "campaign": { "type": "object", "properties": { "contractVersion": { "const": "1.0.0" }, "campaignId": { "type": "string" }, "runNumber": { "type": "integer", "minimum": 1 }, "setup": { "type": "object", "properties": { "contractVersion": { "const": "1.0.0" }, "situationId": { "type": "string" }, "challenge": { "enum": ["supply_inventory", "promotion_demand", "staffing_capacity", "pricing_profit", "experience_reputation"] }, "cuisineLabel": { "type": "string" }, "goal": { "enum": ["cash_stability", "service_quality", "controlled_growth", "reduce_waste", "better_reviews"] }, "constraint": { "enum": ["cash", "kitchen_capacity", "staff", "supplier_reliability", "customer_awareness"] }, "volatility": { "enum": ["steady", "variable", "unpredictable"] }, "skin": { "enum": ["food_truck", "small_restaurant", "large_restaurant"] }, "seed": { "type": "integer", "minimum": 0, "maximum": 4294967295 } }, "required": ["contractVersion", "situationId", "challenge", "cuisineLabel", "goal", "constraint", "volatility", "skin"], "additionalProperties": false }, "seed": { "type": "integer", "minimum": 0, "maximum": 4294967295 }, "rngCursor": { "type": "integer", "minimum": 0 }, "month": { "enum": ["oct", "nov", "dec", "jan"] }, "week": { "type": "integer", "minimum": 1, "maximum": 4 }, "day": { "type": "integer", "minimum": 1, "maximum": 7 }, "phase": { "enum": ["forecast", "planning", "running", "awaiting_choice", "month_review", "complete"] }, "metrics": { "type": "object", "properties": { "cash": { "type": "integer" }, "popularity": { "type": "number", "minimum": 0, "maximum": 100 }, "reviews": { "type": "number", "minimum": 1, "maximum": 5 }, "profitMonth": { "type": "integer" }, "profitSeason": { "type": "integer" }, "stockServings": { "type": "integer", "minimum": 0 }, "staffMorale": { "type": "number", "minimum": 0, "maximum": 100 }, "supplierTrust": { "type": "number", "minimum": 0, "maximum": 100 }, "avgWaitMinutes": { "type": "number", "minimum": 0 }, "wastePct": { "type": "number", "minimum": 0, "maximum": 100 } }, "required": ["cash", "popularity", "reviews", "profitMonth", "profitSeason", "stockServings", "staffMorale", "supplierTrust", "avgWaitMinutes", "wastePct"], "additionalProperties": false }, "plan": { "type": "object", "properties": { "purchasing": { "enum": ["lean", "standard", "stock_up"] }, "backupSupplier": { "type": "boolean" }, "staffingHours": { "type": "integer", "minimum": 1, "maximum": 5 }, "training": { "type": "boolean" }, "priceAdjustPct": { "type": "integer", "minimum": -10, "maximum": 15 }, "promotion": { "enum": ["none", "weekday_deal", "loyalty_stamp", "local_ads"] }, "promotionBudget": { "type": "integer", "minimum": 0, "maximum": 2e3 }, "cashReserve": { "type": "integer", "minimum": 0 } }, "required": ["purchasing", "backupSupplier", "staffingHours", "training", "priceAdjustPct", "promotion", "promotionBudget", "cashReserve"], "additionalProperties": false }, "commitments": { "type": "array", "items": { "type": "object", "properties": { "id": { "type": "string" }, "kind": { "enum": ["supplier_contract", "catering_booking", "hiring", "loan", "promotion"] }, "title": { "type": "string" }, "dueMonth": { "enum": ["oct", "nov", "dec", "jan"] }, "dueWeek": { "type": "integer", "minimum": 1, "maximum": 4 }, "cashImpact": { "type": "integer" }, "capacityImpactPct": { "type": "number", "minimum": 0, "maximum": 100 }, "status": { "enum": ["open", "met", "failed", "cancelled"] } }, "required": ["id", "kind", "title", "dueMonth", "dueWeek", "cashImpact", "capacityImpactPct", "status"], "additionalProperties": false } }, "ledger": { "type": "array", "items": { "type": "object", "properties": { "id": { "type": "string" }, "month": { "enum": ["oct", "nov", "dec", "jan"] }, "week": { "type": "integer", "minimum": 1, "maximum": 4 }, "day": { "type": "integer", "minimum": 1, "maximum": 7 }, "kind": { "enum": ["revenue", "ingredients_bought", "ingredients_used", "wages", "rent", "other", "promotion", "waste", "event", "reserve"] }, "cashDelta": { "type": "integer" }, "profitDelta": { "type": "integer" }, "cause": { "type": "string" }, "sourceId": { "type": "string" } }, "required": ["id", "month", "week", "day", "kind", "cashDelta", "profitDelta", "cause"], "additionalProperties": false } }, "decisionHistory": { "type": "array", "items": { "type": "object", "properties": { "eventId": { "type": "string" }, "templateId": { "type": "string" }, "month": { "enum": ["oct", "nov", "dec", "jan"] }, "week": { "type": "integer", "minimum": 1, "maximum": 4 }, "choiceId": { "type": "string" }, "choiceLabel": { "type": "string" }, "resultSummary": { "type": "string" } }, "required": ["eventId", "templateId", "month", "week", "choiceId", "choiceLabel", "resultSummary"], "additionalProperties": false } }, "pendingDecision": { "type": "object", "properties": { "eventId": { "type": "string" }, "templateId": { "type": "string" }, "title": { "type": "string" }, "body": { "type": "string" }, "urgency": { "enum": ["info", "important", "urgent"] }, "whyNow": { "type": "string" }, "choices": { "type": "array", "items": { "type": "object", "properties": { "id": { "type": "string" }, "label": { "type": "string" }, "detail": { "type": "string" }, "hints": { "type": "array", "items": { "type": "string" } }, "enabled": { "type": "boolean" }, "disabledReason": { "type": "string" } }, "required": ["id", "label", "detail", "hints", "enabled"], "additionalProperties": false }, "minItems": 1 } }, "required": ["eventId", "templateId", "title", "body", "urgency", "whyNow", "choices"], "additionalProperties": false }, "availableAdjustments": { "type": "array", "items": { "type": "object", "properties": { "id": { "type": "string" }, "label": { "type": "string" }, "effectSummary": { "type": "string" } }, "required": ["id", "label", "effectSummary"], "additionalProperties": false } }, "monthReviews": { "type": "array", "items": { "type": "object", "properties": { "month": { "enum": ["oct", "nov", "dec", "jan"] }, "revenue": { "type": "integer" }, "profit": { "type": "integer" }, "cashStart": { "type": "integer" }, "cashEnd": { "type": "integer" }, "popularityStart": { "type": "number", "minimum": 0, "maximum": 100 }, "popularityEnd": { "type": "number", "minimum": 0, "maximum": 100 }, "reviewsStart": { "type": "number", "minimum": 1, "maximum": 5 }, "reviewsEnd": { "type": "number", "minimum": 1, "maximum": 5 }, "explanations": { "type": "array", "items": { "type": "object", "properties": { "id": { "type": "string" }, "metric": { "enum": ["cash", "profit", "reviews", "popularity", "waste", "wait"] }, "summary": { "type": "string" }, "causes": { "type": "array", "items": { "type": "object", "properties": { "label": { "type": "string" }, "amount": { "type": "number" }, "ledgerIds": { "type": "array", "items": { "type": "string" } } }, "required": ["label", "ledgerIds"], "additionalProperties": false } } }, "required": ["id", "metric", "summary", "causes"], "additionalProperties": false } }, "carriedForward": { "type": "array", "items": { "type": "object", "properties": { "id": { "type": "string" }, "kind": { "enum": ["supplier_contract", "catering_booking", "hiring", "loan", "promotion"] }, "title": { "type": "string" }, "dueMonth": { "enum": ["oct", "nov", "dec", "jan"] }, "dueWeek": { "type": "integer", "minimum": 1, "maximum": 4 }, "cashImpact": { "type": "integer" }, "capacityImpactPct": { "type": "number", "minimum": 0, "maximum": 100 }, "status": { "enum": ["open", "met", "failed", "cancelled"] } }, "required": ["id", "kind", "title", "dueMonth", "dueWeek", "cashImpact", "capacityImpactPct", "status"], "additionalProperties": false } }, "nextMonthRisks": { "type": "array", "items": { "type": "string" } } }, "required": ["month", "revenue", "profit", "cashStart", "cashEnd", "popularityStart", "popularityEnd", "reviewsStart", "reviewsEnd", "explanations", "carriedForward", "nextMonthRisks"], "additionalProperties": false }, "maxItems": 4 }, "internal": { "type": "object" } }, "required": ["contractVersion", "campaignId", "runNumber", "setup", "seed", "rngCursor", "month", "week", "day", "phase", "metrics", "commitments", "ledger", "decisionHistory", "availableAdjustments", "monthReviews", "internal"], "additionalProperties": false }, "history": { "type": "array", "items": { "type": "object", "properties": { "runId": { "type": "string" }, "savedAtIso": { "type": "string" }, "result": { "type": "object", "properties": { "campaignId": { "type": "string" }, "runNumber": { "type": "integer", "minimum": 1 }, "seed": { "type": "integer", "minimum": 0, "maximum": 4294967295 }, "setup": { "type": "object", "properties": { "contractVersion": { "const": "1.0.0" }, "situationId": { "type": "string" }, "challenge": { "enum": ["supply_inventory", "promotion_demand", "staffing_capacity", "pricing_profit", "experience_reputation"] }, "cuisineLabel": { "type": "string" }, "goal": { "enum": ["cash_stability", "service_quality", "controlled_growth", "reduce_waste", "better_reviews"] }, "constraint": { "enum": ["cash", "kitchen_capacity", "staff", "supplier_reliability", "customer_awareness"] }, "volatility": { "enum": ["steady", "variable", "unpredictable"] }, "skin": { "enum": ["food_truck", "small_restaurant", "large_restaurant"] }, "seed": { "type": "integer", "minimum": 0, "maximum": 4294967295 } }, "required": ["contractVersion", "situationId", "challenge", "cuisineLabel", "goal", "constraint", "volatility", "skin"], "additionalProperties": false }, "final": { "type": "object", "properties": { "cash": { "type": "integer" }, "popularity": { "type": "number", "minimum": 0, "maximum": 100 }, "reviews": { "type": "number", "minimum": 1, "maximum": 5 }, "profitMonth": { "type": "integer" }, "profitSeason": { "type": "integer" }, "stockServings": { "type": "integer", "minimum": 0 }, "staffMorale": { "type": "number", "minimum": 0, "maximum": 100 }, "supplierTrust": { "type": "number", "minimum": 0, "maximum": 100 }, "avgWaitMinutes": { "type": "number", "minimum": 0 }, "wastePct": { "type": "number", "minimum": 0, "maximum": 100 } }, "required": ["cash", "popularity", "reviews", "profitMonth", "profitSeason", "stockServings", "staffMorale", "supplierTrust", "avgWaitMinutes", "wastePct"], "additionalProperties": false }, "monthlyProfit": { "type": "array", "items": { "type": "object", "properties": { "month": { "enum": ["oct", "nov", "dec", "jan"] }, "profit": { "type": "integer" }, "cashEnd": { "type": "integer" } }, "required": ["month", "profit", "cashEnd"], "additionalProperties": false }, "minItems": 4, "maxItems": 4 }, "score": { "type": "object", "properties": { "total": { "type": "number", "minimum": 0, "maximum": 100 }, "reviews": { "type": "number", "minimum": 0, "maximum": 100 }, "profit": { "type": "number", "minimum": 0, "maximum": 100 }, "popularity": { "type": "number", "minimum": 0, "maximum": 100 }, "goal": { "type": "number", "minimum": 0, "maximum": 100 }, "weights": { "type": "object", "properties": { "reviews": { "type": "number", "minimum": 0, "maximum": 1 }, "profit": { "type": "number", "minimum": 0, "maximum": 1 }, "popularity": { "type": "number", "minimum": 0, "maximum": 1 }, "goal": { "type": "number", "minimum": 0, "maximum": 1 } }, "required": ["reviews", "profit", "popularity", "goal"], "additionalProperties": false }, "cappedByCashCrisis": { "type": "boolean" } }, "required": ["total", "reviews", "profit", "popularity", "goal", "weights", "cappedByCashCrisis"], "additionalProperties": false }, "goalOutcome": { "type": "object", "properties": { "achieved": { "type": "boolean" }, "headline": { "type": "string" }, "details": { "type": "array", "items": { "type": "string" } } }, "required": ["achieved", "headline", "details"], "additionalProperties": false }, "highlights": { "type": "array", "items": { "type": "string" } } }, "required": ["campaignId", "runNumber", "seed", "setup", "final", "monthlyProfit", "score", "goalOutcome", "highlights"], "additionalProperties": false } }, "required": ["runId", "result"], "additionalProperties": false } } }, "required": ["format", "contractVersion", "engineVersion", "savedAtIso", "campaign", "history"], "additionalProperties": false };

  // dist/src/validate.js
  function validState(s) {
    if (!s || s.contractVersion !== "1.0.0" || !months.includes(s.month) || ![1, 2, 3, 4].includes(s.week) || ![1, 2, 3, 4, 5, 6, 7].includes(s.day) || !["forecast", "planning", "running", "awaiting_choice", "month_review", "complete"].includes(s.phase) || !Number.isInteger(s.seed) || s.seed < 0 || s.seed > 4294967295 || !Number.isInteger(s.runNumber) || s.runNumber < 1 || !Number.isInteger(s.rngCursor) || s.rngCursor < 0 || !s.metrics || !["cash", "popularity", "reviews", "profitMonth", "profitSeason", "stockServings", "staffMorale", "supplierTrust", "avgWaitMinutes", "wastePct"].every((k) => Number.isFinite(s.metrics[k])) || ["popularity", "staffMorale", "supplierTrust", "wastePct"].some((k) => s.metrics[k] < 0 || s.metrics[k] > 100) || !Number.isInteger(s.metrics.cash) || !Number.isInteger(s.metrics.profitSeason) || !Number.isInteger(s.metrics.profitMonth) || s.metrics.stockServings < 0 || !Number.isInteger(s.metrics.stockServings) || s.metrics.reviews < 1 || s.metrics.reviews > 5 || !Array.isArray(s.commitments) || !Array.isArray(s.ledger) || !Array.isArray(s.monthReviews) || !Array.isArray(s.decisionHistory) || !Array.isArray(s.availableAdjustments) || !s.internal)
      return false;
    const i = I(s);
    if (!Number.isInteger(i.days) || i.days < 0 || i.days > 112 || !Number.isInteger(i.inventoryValue) || i.inventoryValue < 0 || i.initialStock + i.bought - i.used - i.waste !== s.metrics.stockServings || !i.streams || Object.values(i.streams).reduce((a, b2) => a + b2, 0) !== s.rngCursor || !Array.isArray(i.weeklyReviews) || !Array.isArray(i.arrivalHistory) || i.arrivalHistory.length !== i.days || !Array.isArray(i.demandHistory) || i.demandHistory.length !== i.days)
      return false;
    const canonical = create(s.setup);
    if (!canonical.ok)
      return false;
    const defaults = I(canonical.value);
    for (const [key, expected] of Object.entries(defaults)) {
      const actual = i[key];
      if (typeof expected !== typeof actual || typeof expected === "number" && !Number.isFinite(actual) || Array.isArray(expected) && !Array.isArray(actual) || expected && typeof expected === "object" && (!actual || typeof actual !== "object"))
        return false;
    }
    if (!Object.values(i.streams).every((x) => Number.isInteger(x) && x >= 0) || i.queue < 0 || i.queue > 40 || i.fatigue < 0 || i.fatigue > 1 || i.costFactor <= 0 || i.capacityFactor <= 0 || i.cateringReserved < 0 || i.cateringReserved > s.metrics.stockServings || i.arrivalHistory.some((x) => !Number.isInteger(x) || x < 0) || i.demandHistory.some((x) => !Number.isFinite(x) || x < 0))
      return false;
    const monthIndex = months.indexOf(s.month), processed = monthIndex * 28 + (s.week - 1) * 7 + s.day - 1;
    if (i.days !== processed + (s.phase === "month_review" || s.phase === "complete" ? 1 : 0) || s.monthReviews.length !== monthIndex + (s.phase === "month_review" || s.phase === "complete" ? 1 : 0))
      return false;
    if (s.pendingDecision && !s.pendingDecision.choices.some((c) => c.enabled))
      return false;
    if (new Set(s.commitments.map((c) => c.id)).size !== s.commitments.length || new Set(s.decisionHistory.map((c) => c.eventId)).size !== s.decisionHistory.length)
      return false;
    if (s.phase === "awaiting_choice" !== !!s.pendingDecision || s.phase === "complete" && (i.days !== 112 || s.monthReviews.length !== 4) || ["running", "awaiting_choice", "month_review", "complete"].includes(s.phase) && !s.plan)
      return false;
    if ((i.initialStock ? 3500 : 0) + s.ledger.filter((e) => e.kind === "ingredients_bought").reduce((a, e) => a - e.cashDelta, 0) + s.ledger.filter((e) => e.kind === "ingredients_used" || e.kind === "waste").reduce((a, e) => a + e.profitDelta, 0) !== i.inventoryValue)
      return false;
    if (s.ledger.filter((e) => e.month === s.month).reduce((a, e) => a + e.profitDelta, 0) !== s.metrics.profitMonth)
      return false;
    const initial = create(s.setup);
    if (!initial.ok || initial.value.seed !== s.seed || initial.value.metrics.cash !== i.start.cash || initial.value.metrics.stockServings !== i.initialStock)
      return false;
    return s.ledger.every((e, k) => e.id === `l${k + 1}` && Number.isInteger(e.cashDelta) && Number.isInteger(e.profitDelta) && months.includes(e.month) && typeof e.cause === "string");
  }

  // dist/src/save.js
  function serialize(s, history, savedAtIso) {
    return JSON.stringify({ format: "rushhour-save", contractVersion: "1.0.0", engineVersion: "1.0.1", savedAtIso, campaign: s, history });
  }
  function deserialize(json) {
    try {
      const x = JSON.parse(json);
      if (typeof x.contractVersion !== "string" || typeof x.engineVersion !== "string")
        return err("CORRUPT_SAVE", "Missing version");
      if (x.contractVersion.split(".")[0] !== "1" || x.engineVersion.split(".")[0] !== "1")
        return err("UNSUPPORTED_VERSION", "Unsupported contract");
      const s = x.campaign;
      if (!matches(x, SaveFileSchema) || x.format !== "rushhour-save" || typeof x.savedAtIso !== "string" || !validState(s) || !Array.isArray(x.history) || !create(s.setup).ok || !Array.isArray(s.ledger) || I(s).start.cash + s.ledger.reduce((a, e) => a + e.cashDelta, 0) !== s.metrics.cash || s.ledger.reduce((a, e) => a + e.profitDelta, 0) !== s.metrics.profitSeason)
        return err("CORRUPT_SAVE", "Invalid save");
      return ok({ state: s, history: x.history });
    } catch {
      return err("CORRUPT_SAVE", "Invalid JSON or state");
    }
  }

  // dist/src/restart.js
  function restart(s, mode) {
    if (!["retry_season", "new_version"].includes(mode))
      return err("INVALID_SETUP", "Invalid restart mode");
    const setup = copy(s.setup);
    if (mode === "new_version")
      setup.seed = hash(`${s.seed}:${s.runNumber + 1}`);
    const r = create(setup);
    if (r.ok)
      r.value.runNumber = s.runNumber + 1;
    return r;
  }

  // dist/src/guidance.js
  var round = (x) => Math.round(x);
  function estimatedArrivals(s) {
    const p = s.plan, i = I(s);
    let weight = b.days[s.day - 1];
    if (s.setup.situationId === "sta_weekend")
      weight *= s.day >= 5 ? 1.2 : (1 - 0.57 * 1.2) / 0.43;
    const promo = p.promotion === "local_ads" ? b.localAdsLift : p.promotion === "loyalty_stamp" ? b.loyaltyLift[s.week - 1] : p.promotion === "weekday_deal" && s.day <= 4 ? b.weekdayDealLift : 0;
    return demand(s) * weight * (1 + promo * Math.min(1, p.promotionBudget / b.promoFullBudget) * (s.setup.situationId === "pro_discount_habit" ? 1.2 : 1) + (i.promoUntil > i.days ? 0.1 : 0)) * (s.setup.situationId === "pro_quiet_weekdays" && s.day <= 4 ? 0.75 : 1);
  }
  function previewPlan(state, plan) {
    const planning = state.phase === "forecast" ? engine.beginPlanning(state) : state.phase === "planning" ? ok(state) : wrong();
    if (!planning.ok)
      return planning;
    const submitted = engine.submitMonthlyPlan(planning.value, plan);
    if (!submitted.ok)
      return submitted;
    const s = submitted.value, i = I(s), p = s.plan, v = vols.indexOf(s.setup.volatility), delay = (s.setup.situationId === "sup_unreliable" ? b.supplierDelay[1] : b.supplierDelay[0]) * b.supplierVolatility[v] * (i.backup ? b.backupDelayMultiplier : 1);
    const weeks = [];
    let totalWages = 0;
    for (let w = 1; w <= 4; w++) {
      const ws = copy(s);
      ws.week = w;
      const wi = I(ws);
      wi.days = I(s).days + (w - 1) * 7;
      let expected = 0, capacity = 0, peak = 0, peakDay = "Mon";
      for (let day = 1; day <= 7; day++) {
        ws.day = day;
        wi.days = I(s).days + (w - 1) * 7 + day - 1;
        const d = estimatedArrivals(ws), c = dailyCapacity(ws);
        expected += d;
        capacity += c;
        if (d / c > peak) {
          peak = d / c;
          peakDay = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][day - 1];
        }
      }
      const catering = s.commitments.filter((c) => c.kind === "catering_booking" && c.status === "open" && c.dueMonth === s.month && c.dueWeek === w).reduce((a, c) => a + round(c.capacityImpactPct * b.capacity / 100), 0);
      const target = round(demand(ws) * b.cover[["lean", "standard", "stock_up"].indexOf(p.purchasing)] + catering);
      const wages = round(b.wages * b.wageFactors[p.staffingHours - 1] * i.wageFactor) + (i.tempUntil >= I(s).days + w * 7 ? b.tempWeeklyWages : 0);
      totalWages += wages;
      weeks.push({ week: w, expectedMeals: round(expected), lowerDemand: round(expected * (1 - b.sigma[v])), upperDemand: round(expected * (1 + b.sigma[v])), capacityMeals: capacity, loadPct: round(100 * expected / capacity), peakDay, peakLoadPct: round(peak * 100), stockTargetMeals: target, cateringReservedMeals: catering, wages });
    }
    const first = weeks[0];
    const unit = cost(s);
    const order = Math.max(0, first.stockTargetMeals - s.metrics.stockServings);
    let affordable = Math.min(order, Math.max(0, Math.floor((spend(s) + 0.5) / unit)));
    while (affordable > 0 && round(affordable * unit) > spend(s))
      affordable--;
    const warnings = [];
    if (weeks.some((w) => w.peakLoadPct > 100))
      warnings.push("On at least one busy day, expected customer demand exceeds kitchen capacity. Longer queues and lost orders are possible.");
    if (weeks.some((w) => w.stockTargetMeals - w.cateringReservedMeals < w.expectedMeals))
      warnings.push("The inventory target is below estimated regular demand in at least one week. Carryover stock may help, but shortages are possible.");
    if (affordable < order)
      warnings.push("Available cash after the reserve cannot fund the entire first-week stock target.");
    if (delay >= 0.15)
      warnings.push("Delivery delays are a material risk; consider backup supply or a stock buffer.");
    if (p.promotion === "weekday_deal")
      warnings.push("Weekday orders receive a 10% discount, even if your promotion budget is small.");
    if (p.promotionBudget > b.promoFullBudget && p.promotion !== "none")
      warnings.push("Promotion budget above $1,000 does not raise modeled demand lift.");
    if (p.training)
      warnings.push("Training is paid now but its capacity and quality benefits begin after the training month.");
    if (p.cashReserve > 0)
      warnings.push("Your reserve protects discretionary spending, not mandatory rent or payroll.");
    if (s.metrics.cash < totalWages + b.rent + b.fixed)
      warnings.push("Cash after upfront spending is below the month\u2019s estimated fixed bills and wages; incoming sales will be important.");
    return ok({ month: s.month, upfrontCost: state.metrics.cash - s.metrics.cash, cashAfterUpfront: s.metrics.cash, spendableCashAfterUpfront: spend(s), reserve: p.cashReserve, menuPrice: Number((b.ticket * (1 + p.priceAdjustPct / 100)).toFixed(2)), ingredientUnitCost: Number(unit.toFixed(2)), deliveryDelayRiskPct: round(delay * 100), estimatedMonthlyWages: totalWages, monthlyRent: b.rent, otherFixedCosts: b.fixed, firstWeekStock: { targetMeals: first.stockTargetMeals, plannedPurchaseMeals: order, affordablePurchaseMeals: affordable, estimatedPurchaseCost: round(affordable * unit) }, weeks, warnings, assumptions: "Planning estimates hold current popularity, fatigue and operating settings constant, assume no new event or delay, and exclude queue carryover. Demand band is \xB1 one configured shock standard deviation, not a guaranteed range. Stock target uses base demand, not promotion lift. Actual results vary." });
  }
  function previewChoice(state, choiceId) {
    if (state.phase !== "awaiting_choice" || !state.pendingDecision)
      return wrong();
    const c = state.pendingDecision.choices.find((x) => x.id === choiceId);
    if (!c)
      return err("UNKNOWN_CHOICE", "Unknown option");
    if (!c.enabled)
      return err("UNKNOWN_CHOICE", c.disabledReason ?? "Unavailable option");
    const resolved = engine.resolveChoice(state, state.pendingDecision.eventId, choiceId);
    if (!resolved.ok)
      return resolved;
    return ok({ choiceId, tradeoff: tradeoff(state, state.pendingDecision.templateId, c.label, state.pendingDecision.whyNow.startsWith("Opening situation."), choiceId), immediate: changes(state, resolved.value), newCommitments: copy(resolved.value.commitments.filter((x) => !state.commitments.some((y) => y.id === x.id))), summary: resolved.value.decisionHistory.at(-1).resultSummary, assumptions: "Exact immediate effect of this choice on a copy of the current state. Does not advance time or reveal future random events; later outcomes depend on subsequent decisions and demand." });
  }
  function getBriefing(state) {
    const x = briefing(state.setup.situationId);
    return { ...copy(x), goal: goalHelp[state.setup.goal], constraint: constraintHelp[state.setup.constraint], volatility: volatilityHelp[state.setup.volatility], metrics: copy(state.metrics) };
  }
  function getReviewGuide(state) {
    const r = state.monthReviews.at(-1);
    if (!r)
      return void 0;
    const i = I(state), month = months.indexOf(r.month), start = month * 28, end = start + 28;
    const demand2 = i.arrivalHistory.slice(start, end).reduce((a, x) => a + x, 0);
    const entries = state.ledger.filter((x) => x.month === r.month);
    const costs = entries.filter((x) => x.profitDelta < 0).reduce((a, x) => a - x.profitDelta, 0);
    return { month: r.month, customersArrived: demand2, revenue: r.revenue, recognizedExpenses: costs, profit: r.profit, cashChange: r.cashEnd - r.cashStart, reviewChange: Number((r.reviewsEnd - r.reviewsStart).toFixed(1)), popularityChange: Number((r.popularityEnd - r.popularityStart).toFixed(2)), cashVsProfit: "Stock purchases reduce cash immediately but are recognized as expenses when ingredients are used or discarded. Deposits may arrive before revenue is recognized.", decisions: copy(state.decisionHistory.filter((d) => d.month === r.month)), explanations: copy(r.explanations), commitments: copy(r.carriedForward), nextMonthRisks: copy(r.nextMonthRisks), note: "These are observed results, not estimates of what would have happened under another decision." };
  }
  function getNextStep(state) {
    const phase = state.phase;
    switch (phase) {
      case "forecast":
        return { title: "Understand the month", body: "Read the demand outlook and any upcoming commitments. Your task is to prepare, not predict every surprise.", action: "Open monthly planning" };
      case "planning":
        return { title: "Build your operating plan", body: "Start with expected demand and busy-day capacity. Compare wages, inventory coverage and spendable cash before confirming. You can change the plan until you submit it.", action: "Preview and confirm plan" };
      case "running":
        return { title: "Watch your restaurant operate", body: "Advance a day or a week. Watch customers waiting, ingredients running low and available cash. Use offered adjustments if the plan needs a change.", action: "Advance time" };
      case "awaiting_choice":
        return { title: "Make a trade-off", body: "Read why this situation matters, compare the options and check their immediate effects. There is no single best choice in every situation.", action: "Choose a response" };
      case "month_review":
        return { title: "Learn from the month", body: "Compare revenue, profit and cash. Review what changed and the commitments that carry forward. Use these results to prepare your next plan.", action: "Continue campaign" };
      case "complete":
        return { title: "Review your season", body: "Review your goal and score breakdown. Retry the same season to explore a different strategy under the same starting seed.", action: "View results" };
    }
  }
  var guidance = { getBriefing, previewPlan, previewChoice, getReviewGuide, getNextStep, getGlossary: () => copy(glossary), getPlanningHelp: () => copy(planningHelp) };

  // dist/src/index.js
  var engine = {
    contractVersion: "1.0.0",
    engineVersion: "1.0.1",
    getCatalog: () => copy(catalog),
    createCampaign: create,
    getForecast(s) {
      return { month: s.month, role: text.forecastRoles[months.indexOf(s.month)], demandOutlook: ["low", "growing", "peak", "slowing"][months.indexOf(s.month)], expectedLoadPct: Math.round(b.demand * (b.season[months.indexOf(s.month)].reduce((a, z) => a + z, 0) / 4) * (b.popularityBase + b.popularityMultiplier * s.metrics.popularity / 100) / (b.capacity * I(s).capacityFactor * (activeTraining(s) ? b.trainingCapacityMultiplier : 1)) * 100), knownEvents: text.forecastEvents[months.indexOf(s.month)].slice(0, s.setup.volatility === "unpredictable" ? 1 : 2), risks: [...s.metrics.supplierTrust < 65 && !I(s).backup ? ["Supplier relationship is weak; delayed deliveries can leave you short of ingredients."] : [], ...s.metrics.cash < b.goalThresholds.reserve ? ["Cash is low; check upcoming payroll, rent and stock costs."] : [], ...s.metrics.avgWaitMinutes > b.goalThresholds.wait ? ["Customers have waited longer than 15 minutes on average this season; check peak-day staffing."] : [], ...s.month === "dec" ? ["Holiday demand can exceed daily kitchen capacity even when the weekly average looks manageable."] : [], ...s.month === "jan" ? ["Demand slows after the holidays; review purchasing and staffing before committing cash."] : []], commitmentsDue: copy(s.commitments.filter((c) => c.status === "open" && c.dueMonth === s.month)), reliability: { steady: "high", variable: "medium", unpredictable: "low" }[s.setup.volatility] };
    },
    beginPlanning(s) {
      return s.phase === "forecast" ? ok({ ...copy(s), phase: "planning" }) : wrong();
    },
    submitMonthlyPlan(s, p) {
      if (s.phase !== "planning")
        return wrong();
      if (!p || !["lean", "standard", "stock_up"].includes(p.purchasing) || ![1, 2, 3, 4, 5].includes(p.staffingHours) || !["none", "weekday_deal", "loyalty_stamp", "local_ads"].includes(p.promotion) || typeof p.training !== "boolean" || typeof p.backupSupplier !== "boolean" || !Number.isInteger(p.priceAdjustPct) || p.priceAdjustPct < -10 || p.priceAdjustPct > 15 || !Number.isInteger(p.promotionBudget) || p.promotionBudget < 0 || p.promotionBudget > 2e3 || !Number.isInteger(p.cashReserve) || p.cashReserve < 0 || p.cashReserve > Math.max(0, s.metrics.cash))
        return err("INVALID_PLAN", "Invalid monthly plan");
      s = copy(s);
      s.plan = copy(p);
      if ((p.backupSupplier && !I(s).backup ? b.backupFee : 0) + (p.training ? b.trainingCost : 0) + (p.promotion === "none" ? 0 : p.promotionBudget) > spend(s))
        return err("INVALID_PLAN", "Insufficient spendable cash");
      I(s).backup = p.backupSupplier || I(s).backup;
      if (I(s).backup)
        ledger(s, "other", -b.backupFee, -b.backupFee, "Backup supplier");
      if (p.training) {
        ledger(s, "other", -b.trainingCost, -b.trainingCost, "Training");
        if (!I(s).training)
          I(s).trainingMonth = months.indexOf(s.month);
        I(s).training = true;
      }
      if (p.promotion !== "none")
        ledger(s, "promotion", -p.promotionBudget, -p.promotionBudget, "Promotion");
      I(s).adjustmentUsed = [];
      s.phase = "running";
      return ok(s);
    },
    advance(s, r) {
      if (s.phase !== "running")
        return wrong();
      if (!r || !["next_day", "next_week", "next_stop"].includes(r.until))
        return err("INVALID_PLAN", "Invalid advance");
      s = copy(s);
      const snapshots = [];
      let stoppedBecause = "day_done";
      do {
        const snap = step(s);
        snapshots.push(snap);
        const end = s.day === 7 && s.week === 4;
        if (end) {
          review(s);
          stoppedBecause = "month_review";
          break;
        }
        card(s);
        if (s.day === 7) {
          s.day = 1;
          s.week = s.week + 1;
          stoppedBecause = "week_done";
        } else {
          s.day = s.day + 1;
          stoppedBecause = "day_done";
        }
        if (s.phase === "awaiting_choice") {
          stoppedBecause = "decision";
          break;
        }
        if (r.until === "next_day" || r.until === "next_week" && snap.day === 7)
          break;
      } while (s.phase === "running");
      const observations = [];
      s.availableAdjustments = [];
      if (s.phase === "running") {
        const i = I(s);
        if (s.metrics.avgWaitMinutes > 20 && !i.adjustmentUsed.includes("extra_staff") && s.plan.staffingHours < 5) {
          s.availableAdjustments.push({ id: "extra_staff", label: "Add staffing", effectSummary: "Increase staffing one level; weekly wages increase." });
          observations.push({ id: `o${i.days}_wait`, month: s.month, week: s.week, text: `Season-average wait is ${s.metrics.avgWaitMinutes} minutes. More staff may help on upcoming busy days, but wages rise.`, severity: "warning", adjustmentId: "extra_staff" });
        }
        if (s.metrics.stockServings < 30 && spend(s) >= 50 && !i.adjustmentUsed.includes("top_up")) {
          s.availableAdjustments.push({ id: "top_up", label: "Top up stock", effectSummary: "Buy up to $300 of stock without spending reserve." });
          observations.push({ id: `o${i.days}_stock`, month: s.month, week: s.week, text: `Only ${s.metrics.stockServings} servings remain in stock, including any reserved stock. A top-up uses cash but can reduce shortages.`, severity: "warning", adjustmentId: "top_up" });
        }
      }
      return ok({ state: s, snapshots, observations, stoppedBecause });
    },
    applyAdjustment(s, id) {
      if (s.phase !== "running")
        return wrong();
      if (!s.availableAdjustments.some((x) => x.id === id))
        return err("UNKNOWN_ADJUSTMENT", `Unavailable adjustment ${id}`);
      s = copy(s);
      if (id === "extra_staff")
        s.plan.staffingHours = Math.min(5, s.plan.staffingHours + 1);
      else if (id === "top_up")
        buy(s, Math.floor(300 / cost(s)), "Mid-month stock top-up", 300);
      else
        return err("UNKNOWN_ADJUSTMENT", "Unknown adjustment");
      I(s).adjustmentUsed.push(id);
      s.availableAdjustments = s.availableAdjustments.filter((x) => x.id !== id);
      return ok(s);
    },
    resolveChoice,
    continueToNextMonth(s) {
      if (s.phase !== "month_review")
        return wrong();
      s = copy(s);
      if (s.month === "jan") {
        s.phase = "complete";
        return ok(s);
      }
      s.month = months[months.indexOf(s.month) + 1];
      s.week = 1;
      s.day = 1;
      s.phase = "forecast";
      s.metrics.profitMonth = 0;
      I(s).monthStart = copy(s.metrics);
      I(s).monthEvents = 0;
      delete s.plan;
      return ok(s);
    },
    getSeasonResult,
    summarizeRun(s, savedAtIso) {
      const r = engine.getSeasonResult(s);
      return r.ok ? ok({ runId: `${s.campaignId}_${s.runNumber}`, savedAtIso, result: r.value }) : r;
    },
    restart,
    serialize,
    deserialize
  };
  return __toCommonJS(index_exports);
})();

var RushHourLegacyModule = RushHourModule;
"use strict";
var RushHourModule = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // dist/src/index.js
  var index_exports = {};
  __export(index_exports, {
    engine: () => engine,
    guidance: () => guidance
  });

  // dist/src/data.js
  var b = {
    "cash": 12e3,
    "demand": 420,
    "ticket": 14,
    "cost": 0.35,
    "capacity": 480,
    "wages": 1625,
    "rent": 3e3,
    "fixed": 1e3,
    "season": [
      [
        0.8,
        0.84,
        0.87,
        0.89
      ],
      [
        0.95,
        1.02,
        1.08,
        1.15
      ],
      [
        1.25,
        1.35,
        1.42,
        1.38
      ],
      [
        0.9,
        0.78,
        0.68,
        0.64
      ]
    ],
    "days": [
      0.1,
      0.1,
      0.11,
      0.12,
      0.18,
      0.22,
      0.17
    ],
    "capacityFactors": [
      0.7,
      0.85,
      1,
      1.15,
      1.28
    ],
    "wageFactors": [
      0.72,
      0.86,
      1,
      1.2,
      1.4
    ],
    "sigma": [
      0.05,
      0.12,
      0.22
    ],
    "cover": [
      0.85,
      1.05,
      1.35
    ],
    "eventImpact": [
      0.7,
      1,
      1.5
    ],
    "positiveShare": [
      0.35,
      0.4,
      0.45
    ],
    "eventCosts": {
      "emergencyStock": 600,
      "substituteCover": 0.5,
      "standardResponse": 250
    },
    "backupFee": 250,
    "backupCostMultiplier": 1.04,
    "trainingCost": 300,
    "tempWeeklyWages": 250,
    "tempDurationDays": 21,
    "tempCapacityMultiplier": 1.15,
    "trainingCapacityMultiplier": 1.05,
    "overdraftFee": 100,
    "spoilageRate": 0.08,
    "perishableShare": 0.6,
    "supplierDelay": [
      0.1,
      0.3
    ],
    "supplierVolatility": [
      0.6,
      1,
      1.5
    ],
    "backupDelayMultiplier": 0.3,
    "priceElasticity": 1.2,
    "sensitiveElasticity": 1.8,
    "popularityBase": 0.7,
    "popularityMultiplier": 0.6,
    "weekdayDealLift": 0.12,
    "weekdayDealDiscount": 0.1,
    "loyaltyLift": [
      0.04,
      0.06,
      0.08,
      0.1
    ],
    "localAdsLift": 0.1,
    "promoFullBudget": 1e3,
    "promoWeeklyPopularity": 2,
    "queueLimit": 40,
    "walkAwayShare": 0.5,
    "baseWait": 8,
    "waitFactor": 40,
    "waitThreshold": 0.8,
    "waitExponent": 1.5,
    "fatigueCapacityFactor": 0.5,
    "fatigueChange": 0.04,
    "utilisationThreshold": 1.05,
    "trainingReviewBonus": 0.1,
    "satisfactionBase": 4.6,
    "waitPenalty": 0.035,
    "stockoutPenalty": 1.2,
    "qualityPenalty": 0.8,
    "fairPriceThreshold": 5,
    "highPricePenalty": 0.04,
    "discountFairness": 0.02,
    "reviewSmoothing": 0.25,
    "popularityReviewFactor": 4,
    "popularityReviewNeutral": 3.5,
    "popularityReviewScale": 1.5,
    "popularityDecay": 1,
    "moralePenalty": 6,
    "moraleBonus": 3,
    "moraleBonusUtilisation": 0.95,
    "trustGain": 3,
    "scoreWeights": {
      "reviews": 0.3,
      "profit": 0.3,
      "popularity": 0.25,
      "goal": 0.15
    },
    "goalThresholds": {
      "reserve": 2e3,
      "wait": 15,
      "reviewServiceGain": 0.3,
      "growth": 15,
      "utilisation": 1.05,
      "waste": 6,
      "reviewWasteTolerance": 0.1,
      "reviewGain": 0.5,
      "reviewTargetCeiling": 4.6
    },
    "scoreProfitMargin": 0.15,
    "scoreReviewMin": 2.5,
    "scoreReviewMax": 4.8,
    "scorePopularityOffset": 15,
    "scorePopularityRange": 45,
    "crisisScoreCap": 60
  };
  var situations = [
    {
      "id": "sup_unreliable",
      "title": "Unreliable main supplier",
      "summary": "supplierTrust 45; delay chance 30%",
      "opening": "Delivery warning before the first busy weekend",
      "challenge": "supply_inventory",
      "keywords": [
        "unreliable",
        "main",
        "supplier"
      ],
      "startingHighlights": [
        "supplierTrust 45; delay chance 30%"
      ],
      "openingTemplateId": "supplier_delay_warning",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "sup_spoilage",
      "title": "Spoilage after a big stock-up",
      "summary": "$3,500 extra aging stock; cash -$2,500",
      "opening": "Stock is ageing; sell, discount or hold?",
      "challenge": "supply_inventory",
      "keywords": [
        "spoilage",
        "after",
        "a",
        "big",
        "stock-up"
      ],
      "startingHighlights": [
        "$3,500 extra aging stock; cash -$2,500"
      ],
      "openingTemplateId": "spoilage_risk",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "sup_single",
      "title": "Single supplier, no backup",
      "summary": "backup unavailable until month 2 unless bought",
      "opening": "Supplier raises prices with short notice",
      "challenge": "supply_inventory",
      "keywords": [
        "single",
        "supplier,",
        "no",
        "backup"
      ],
      "startingHighlights": [
        "backup unavailable until month 2 unless bought"
      ],
      "openingTemplateId": "supplier_price_hike",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "pro_quiet_weekdays",
      "title": "Quiet weekdays",
      "summary": "Mon to Thu demand x0.75; staff idle",
      "opening": "Offer to test a weekday deal",
      "challenge": "promotion_demand",
      "keywords": [
        "quiet",
        "weekdays"
      ],
      "startingHighlights": [
        "Mon to Thu demand x0.75; staff idle"
      ],
      "openingTemplateId": "weekday_slump",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "pro_discount_habit",
      "title": "Discount dependence",
      "summary": "popularity 60; margin thin; promoMult sensitive",
      "opening": "Regulars only come on deal days",
      "challenge": "promotion_demand",
      "keywords": [
        "discount",
        "dependence"
      ],
      "startingHighlights": [
        "popularity 60; margin thin; promoMult sensitive"
      ],
      "openingTemplateId": "discount_regret",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "pro_unknown",
      "title": "Great food, few people know",
      "summary": "popularity 25; reviews 4.5",
      "opening": "A local blogger wants a visit",
      "challenge": "promotion_demand",
      "keywords": [
        "great",
        "food,",
        "few",
        "people",
        "know"
      ],
      "startingHighlights": [
        "popularity 25; reviews 4.5"
      ],
      "openingTemplateId": "viral_local_mention",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "sta_peak_slow",
      "title": "Peak-hour slowdown",
      "summary": "capacity -10%; utilisation near 1.0 in weekends",
      "opening": "Friday queue passes 30 minutes",
      "challenge": "staffing_capacity",
      "keywords": [
        "peak-hour",
        "slowdown"
      ],
      "startingHighlights": [
        "capacity -10%; utilisation near 1.0 in weekends"
      ],
      "openingTemplateId": "promo_success_overload",
      "openingDay": 5,
      "openingChoices": []
    },
    {
      "id": "sta_turnover",
      "title": "High staff turnover",
      "summary": "morale 40; wage +5%",
      "opening": "Two staff hand in notice",
      "challenge": "staffing_capacity",
      "keywords": [
        "high",
        "staff",
        "turnover"
      ],
      "startingHighlights": [
        "morale 40; wage +5%"
      ],
      "openingTemplateId": "staff_absence",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "sta_weekend",
      "title": "Weekend chaos",
      "summary": "day weights shift +20% to Fri to Sun",
      "opening": "Saturday booking collides with a staff gap",
      "challenge": "staffing_capacity",
      "keywords": [
        "weekend",
        "chaos"
      ],
      "startingHighlights": [
        "day weights shift +20% to Fri to Sun"
      ],
      "openingTemplateId": "group_booking_walkin",
      "openingDay": 6,
      "openingChoices": []
    },
    {
      "id": "pri_cost_rise",
      "title": "Ingredient costs rising",
      "summary": "ingredient cost 39%; elasticity 1.2",
      "opening": "Supplier notice of another increase",
      "challenge": "pricing_profit",
      "keywords": [
        "ingredient",
        "costs",
        "rising"
      ],
      "startingHighlights": [
        "ingredient cost 39%; elasticity 1.2"
      ],
      "openingTemplateId": "cost_rise_notice",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "pri_underpriced",
      "title": "Underpriced best-seller",
      "summary": "best-seller 30% of orders at margin 45% of normal",
      "opening": "Regulars love the dish; raise its price?",
      "challenge": "pricing_profit",
      "keywords": [
        "underpriced",
        "best-seller"
      ],
      "startingHighlights": [
        "best-seller 30% of orders at margin 45% of normal"
      ],
      "openingTemplateId": "price_complaint",
      "openingDay": 3,
      "openingChoices": [
        "Raise best-seller price",
        "Keep price",
        "Reduce portion"
      ]
    },
    {
      "id": "pri_sensitive",
      "title": "Price-sensitive neighbourhood",
      "summary": "elasticity 1.8; reviews 4.2",
      "opening": "Neighbouring spot cuts prices",
      "challenge": "pricing_profit",
      "keywords": [
        "price-sensitive",
        "neighbourhood"
      ],
      "startingHighlights": [
        "elasticity 1.8; reviews 4.2"
      ],
      "openingTemplateId": "rival_promo",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "exp_slow_service",
      "title": "Good food, slow service",
      "summary": "reviews 3.7 mostly from waits; capacity -5%",
      "opening": "A review mentions a 40-minute wait",
      "challenge": "experience_reputation",
      "keywords": [
        "good",
        "food,",
        "slow",
        "service"
      ],
      "startingHighlights": [
        "reviews 3.7 mostly from waits; capacity -5%"
      ],
      "openingTemplateId": "review_blowup",
      "openingDay": 3,
      "openingChoices": [
        "Adjust staffing",
        "Simplify menu",
        "Apologize"
      ]
    },
    {
      "id": "exp_inconsistent",
      "title": "Inconsistent quality",
      "summary": "qualityIssueShare 12% until training",
      "opening": "A dish comes out wrong for a regular",
      "challenge": "experience_reputation",
      "keywords": [
        "inconsistent",
        "quality"
      ],
      "startingHighlights": [
        "qualityIssueShare 12% until training"
      ],
      "openingTemplateId": "review_blowup",
      "openingDay": 3,
      "openingChoices": [
        "Retrain staff",
        "Replace dish",
        "Apologize"
      ]
    },
    {
      "id": "exp_low_repeat",
      "title": "Few repeat customers",
      "summary": "loyalty low: popularity decays 2 per week",
      "opening": "Loyalty stamp idea from a customer",
      "challenge": "experience_reputation",
      "keywords": [
        "few",
        "repeat",
        "customers"
      ],
      "startingHighlights": [
        "loyalty low: popularity decays 2 per week"
      ],
      "openingTemplateId": "loyal_regulars_feedback",
      "openingDay": 3,
      "openingChoices": [
        "Start loyalty stamps",
        "Ask for a referral",
        "Keep current plan"
      ]
    }
  ];
  var events = [
    {
      "id": "supplier_delay_warning",
      "condition": "Trust low, no backup",
      "choices": [
        "Emergency stock",
        "simplify menu",
        "sign backup"
      ],
      "followup": "backup_supplier_offer"
    },
    {
      "id": "supplier_price_hike",
      "condition": "Nov or Dec, no fixed-price contract",
      "choices": [
        "Lock price now",
        "absorb",
        "switch"
      ],
      "followup": "cost_rise_notice"
    },
    {
      "id": "backup_supplier_offer",
      "condition": "After 1 resolved without backup",
      "choices": [
        "Sign",
        "decline"
      ],
      "followup": "supplier_trust change"
    },
    {
      "id": "supplier_early_payment_demand",
      "condition": "Cash low after a stock-up or contract",
      "choices": [
        "Pay now",
        "negotiate",
        "reduce order"
      ],
      "followup": "overdraft risk"
    },
    {
      "id": "spoilage_risk",
      "condition": "Stock above 1.3x demand in a quiet week",
      "choices": [
        "Discount",
        "donate",
        "hold"
      ],
      "followup": "waste entries"
    },
    {
      "id": "delivery_substitute_offer",
      "condition": "Delay occurs",
      "choices": [
        "Accept substitute at small saving"
      ],
      "followup": "review effect"
    },
    {
      "id": "staff_absence",
      "condition": "Morale below 50 or random",
      "choices": [
        "Cover shifts",
        "temp worker",
        "close early"
      ],
      "followup": "burnout"
    },
    {
      "id": "staff_burnout",
      "condition": "Utilisation >1.05 for 2 weeks",
      "choices": [
        "Rest day",
        "bonus",
        "ignore"
      ],
      "followup": "turnover"
    },
    {
      "id": "temp_staff_offer",
      "condition": "December or after 7/8",
      "choices": [
        "Hire temp for 3 weeks"
      ],
      "followup": "hire_cost_regret"
    },
    {
      "id": "training_payoff",
      "condition": "Training bought in October, December",
      "choices": [
        "Use in rush"
      ],
      "followup": "capacity bonus applies"
    },
    {
      "id": "weekday_slump",
      "condition": "Weekday utilisation < 0.6",
      "choices": [
        "Run weekday deal",
        "cut hours"
      ],
      "followup": "discount_regret"
    },
    {
      "id": "viral_local_mention",
      "condition": "Random; higher weight when unpredictable",
      "choices": [
        "Lean in",
        "stay steady"
      ],
      "followup": "promo_success_overload"
    },
    {
      "id": "promo_success_overload",
      "condition": "Promotion lift pushes utilisation >1.1",
      "choices": [
        "Limit orders",
        "add staff",
        "push on"
      ],
      "followup": "review blowup"
    },
    {
      "id": "discount_regret",
      "condition": "Discount orders >35% of weekday orders",
      "choices": [
        "End deal",
        "keep",
        "swap to loyalty"
      ],
      "followup": "popularity change"
    },
    {
      "id": "catering_booking_offer",
      "condition": "Nov or Dec, capacity headroom or not",
      "choices": [
        "Accept",
        "negotiate smaller",
        "decline"
      ],
      "followup": "catering_deposit_due, catering_delivery_day"
    },
    {
      "id": "group_booking_walkin",
      "condition": "Random, weekend",
      "choices": [
        "Accept group",
        "decline"
      ],
      "followup": "kitchen backlog"
    },
    {
      "id": "rival_promo",
      "condition": "Rule-based rival reacts to your prices",
      "choices": [
        "Match",
        "ignore",
        "differentiate"
      ],
      "followup": "rival_copies_offering"
    },
    {
      "id": "rival_copies_offering",
      "condition": "After premium or loyalty move",
      "choices": [
        "Respond",
        "hold"
      ],
      "followup": "market share"
    },
    {
      "id": "price_complaint",
      "condition": "priceAdjustPct > 8 and reviews falling",
      "choices": [
        "Hold",
        "roll back",
        "explain value"
      ],
      "followup": "review effect"
    },
    {
      "id": "cost_rise_notice",
      "condition": "Ingredient cost up",
      "choices": [
        "Raise prices",
        "shrink portions",
        "absorb"
      ],
      "followup": "price_complaint"
    },
    {
      "id": "review_blowup",
      "condition": "Reviews drop 0.3+ in 2 weeks",
      "choices": [
        "Respond",
        "compensate",
        "ignore"
      ],
      "followup": "popularity change"
    },
    {
      "id": "loyal_regulars_feedback",
      "condition": "Reviews >= 4.3",
      "choices": [
        "Ask for a referral",
        "thank only"
      ],
      "followup": "popularity gain"
    },
    {
      "id": "holiday_party_rush",
      "condition": "December week 2 to 3",
      "choices": [
        "Take bookings",
        "cap at capacity"
      ],
      "followup": "kitchen backlog"
    },
    {
      "id": "january_cash_squeeze",
      "condition": "January, cash low, commitments open",
      "choices": [
        "Cut hours",
        "negotiate",
        "use reserve"
      ],
      "followup": "hire_cost_regret"
    },
    {
      "id": "stock_clearance_choice",
      "condition": "January, excess stock",
      "choices": [
        "Special menu",
        "donate",
        "hold"
      ],
      "followup": "waste entries"
    },
    {
      "id": "hire_cost_regret",
      "condition": "January, December hires still on payroll",
      "choices": [
        "End temp",
        "keep",
        "retrain"
      ],
      "followup": "wage commitments"
    },
    {
      "id": "weekly_cost_check",
      "condition": "A routine review of the next stock order is due. No new supplier failure is implied.",
      "choices": [
        "Keep purchasing",
        "Move to lean purchasing",
        "Move to standard purchasing"
      ],
      "followup": "Next weekly purchase"
    },
    {
      "id": "service_check",
      "condition": "A routine service planning check is due. No new staffing failure is implied.",
      "choices": [
        "Keep staffing",
        "Add hours",
        "Reduce hours"
      ],
      "followup": "Next operating day"
    }
  ];
  var text = {
    "forecastRoles": [
      "Prepare",
      "Grow",
      "Survive",
      "Recover"
    ],
    "forecastEvents": [
      [
        "Opening challenge",
        "Regular weekly deliveries"
      ],
      [
        "Growing demand",
        "Possible catering enquiries"
      ],
      [
        "Holiday rush",
        "Potential staff and kitchen pressure"
      ],
      [
        "Post-holiday slowdown",
        "Review outstanding commitments"
      ]
    ],
    "highlights": {
      "retry": "Try adjusting staffing and purchasing on your next run.",
      "cateringMet": "A catering booking delivered on time, using reserved kitchen capacity.",
      "cateringFailed": "A catering booking could not be delivered; the deposit was refunded.",
      "cashCrisis": "At least one month ended with negative cash.",
      "goalAchieved": "You achieved the selected season goal."
    }
  };
  var playerGuidance = {
    "briefings": {
      "sup_unreliable": {
        "title": "Your main supplier is unreliable",
        "body": "Deliveries may arrive late, leaving you unable to serve customers even when your kitchen has room.",
        "startingCondition": "Supplier trust starts at 45/100; base delivery delay risk is 30% before volatility or backup protection.",
        "mission": "Protect ingredient availability without overspending.",
        "watch": [
          "Stock",
          "supplier trust",
          "cash"
        ]
      },
      "sup_spoilage": {
        "title": "You have too much aging stock",
        "body": "Ingredients already in storage may spoil before you can sell them.",
        "startingCondition": "You start with 714 servings and $9,500 cash. Existing stock is valued at $3,500.",
        "mission": "Use existing stock before buying more; protect cash and reviews.",
        "watch": [
          "Stock",
          "waste",
          "cash"
        ]
      },
      "sup_single": {
        "title": "You rely on one supplier",
        "body": "A single supplier can raise prices or interrupt deliveries without a convenient alternative.",
        "startingCondition": "A backup supplier is restricted for the opening warning in October unless already arranged.",
        "mission": "Balance price certainty, supplier trust and cash.",
        "watch": [
          "Supplier trust",
          "ingredient cost",
          "cash"
        ]
      },
      "pro_quiet_weekdays": {
        "title": "Weekdays are too quiet",
        "body": "Your restaurant has fewer customers early in the week, leaving staff and kitchen capacity unused.",
        "startingCondition": "Monday\u2013Thursday demand is 25% below the otherwise expected level.",
        "mission": "Attract weekday customers without giving away too much margin.",
        "watch": [
          "Demand",
          "wages",
          "profit"
        ]
      },
      "pro_discount_habit": {
        "title": "Customers wait for discounts",
        "body": "Your restaurant is well known, but discount-driven demand can reduce earnings per order.",
        "startingCondition": "Popularity starts at 60/100; this situation responds more strongly to promotions.",
        "mission": "Build repeat demand while protecting earnings per meal.",
        "watch": [
          "Profit",
          "popularity",
          "promotion costs"
        ]
      },
      "pro_unknown": {
        "title": "Great food, but few people know you",
        "body": "Customers who visit like your food, but awareness is low.",
        "startingCondition": "Reviews start at 4.5/5 and popularity at 25/100.",
        "mission": "Grow awareness without overwhelming the kitchen.",
        "watch": [
          "Popularity",
          "reviews",
          "capacity"
        ]
      },
      "sta_peak_slow": {
        "title": "Your kitchen struggles at busy times",
        "body": "Orders arrive faster than your kitchen can prepare them, especially on busy days.",
        "startingCondition": "Kitchen capacity is 10% below normal.",
        "mission": "Serve more of the rush without making labor costs unsustainable.",
        "watch": [
          "Wait times",
          "staffing",
          "reviews"
        ]
      },
      "sta_turnover": {
        "title": "Your team is stretched",
        "body": "Low staff morale and higher labor costs make the restaurant harder to run.",
        "startingCondition": "Staff morale starts at 40/100; base wages are 5% higher.",
        "mission": "Protect team morale while keeping payroll affordable.",
        "watch": [
          "Morale",
          "wages",
          "waiting time"
        ]
      },
      "sta_weekend": {
        "title": "Weekends are unusually busy",
        "body": "A larger share of customers visits Friday through Sunday; weekdays are quieter in comparison.",
        "startingCondition": "Weekend demand weights are 20% higher than normal; weekday weights are reduced.",
        "mission": "Prepare for peak days rather than just average weekly demand.",
        "watch": [
          "Peak-day capacity",
          "stock",
          "waits"
        ]
      },
      "pri_cost_rise": {
        "title": "Ingredients are getting expensive",
        "body": "Food costs are eating into the money you keep from every order.",
        "startingCondition": "Ingredient cost starts at 39% of the $14 base ticket, rather than 35%.",
        "mission": "Restore margin without driving customers away.",
        "watch": [
          "Ingredient cost",
          "prices",
          "reviews"
        ]
      },
      "pri_underpriced": {
        "title": "Your best-seller earns too little",
        "body": "A popular dish has weak margins; many sales do not necessarily translate into strong profit.",
        "startingCondition": "The scenario models a higher blended ingredient cost.",
        "mission": "Improve profit per order while retaining customers.",
        "watch": [
          "Prices",
          "profit",
          "reviews"
        ]
      },
      "pri_sensitive": {
        "title": "Customers are sensitive to prices",
        "body": "Even small price changes can affect how many customers choose your restaurant.",
        "startingCondition": "Demand reacts more strongly to price changes; reviews start at 4.2/5.",
        "mission": "Find a price that preserves demand and margin.",
        "watch": [
          "Demand",
          "price",
          "profit"
        ]
      },
      "exp_slow_service": {
        "title": "Good food, slow service",
        "body": "Guests are frustrated by waiting, even though they like the food.",
        "startingCondition": "Reviews start at 3.7/5 and capacity is 5% below normal.",
        "mission": "Improve service speed without overspending.",
        "watch": [
          "Waits",
          "reviews",
          "staffing"
        ]
      },
      "exp_inconsistent": {
        "title": "Food quality is inconsistent",
        "body": "Some orders fall short of customers\u2019 expectations, which can harm reviews.",
        "startingCondition": "The model applies a 12% quality-issue share until training becomes active.",
        "mission": "Improve consistency while keeping costs manageable.",
        "watch": [
          "Training",
          "reviews",
          "cash"
        ]
      },
      "exp_low_repeat": {
        "title": "Customers rarely return",
        "body": "You need more repeat visits to maintain awareness and demand over time.",
        "startingCondition": "Popularity decays twice as quickly as normal each week.",
        "mission": "Build repeat business and customer loyalty.",
        "watch": [
          "Popularity",
          "reviews",
          "promotions"
        ]
      }
    },
    "cards": {
      "supplier_delay_warning": {
        "title": "Delivery at risk",
        "body": "Your usual supplier may not deliver as expected. Missing ingredients can mean lost orders.",
        "choices": {
          "Emergency stock": "Buy extra ingredients now; protects available stock but ties up cash.",
          "simplify menu": "Temporarily increase kitchen capacity by simplifying the menu; reviews take a small hit.",
          "sign backup": "Arrange backup supply; lowers delivery risk but adds recurring fees and ingredient costs."
        }
      },
      "supplier_price_hike": {
        "title": "Supplier raises prices",
        "body": "Ingredients may become more expensive. Decide how much price uncertainty you can tolerate.",
        "choices": {
          "Lock price now": "Pay to lock supplier pricing; prevents later price-hike warnings.",
          "absorb": "Avoid an upfront fee, but ingredient costs rise.",
          "switch": "Try a different supplier; no upfront fee, but supplier trust falls."
        }
      },
      "backup_supplier_offer": {
        "title": "A backup supplier is available",
        "body": "An alternative supplier can reduce delivery risk, but reliability comes at a cost.",
        "choices": {
          "Sign": "Arrange backup supply; lower delay risk in exchange for recurring fees and higher ingredient costs.",
          "decline": "Do not sign; avoid the fee but keep current delivery exposure."
        }
      },
      "supplier_early_payment_demand": {
        "title": "Supplier asks for early payment",
        "body": "Your supplier wants money sooner. Protect your cash without damaging the relationship.",
        "choices": {
          "Pay now": "Pay the response fee now; supplier trust improves, but cash falls.",
          "negotiate": "Avoid immediate spending; supplier trust falls slightly.",
          "reduce order": "Switch to lean purchases; conserve cash but increase shortage risk."
        }
      },
      "spoilage_risk": {
        "title": "Stock may spoil",
        "body": "Ingredients in storage are at risk of going unused. Consider ways to reduce excess stock.",
        "choices": {
          "Discount": "Use weekday discounts and lower menu prices; may help sell stock, but lowers revenue per meal.",
          "donate": "Donate about one fifth of stock; improves popularity but records the ingredients as waste expense.",
          "hold": "Keep stock; preserve ingredients but remain exposed to spoilage."
        }
      },
      "delivery_substitute_offer": {
        "title": "Alternative delivery available",
        "body": "A substitute shipment can replenish stock but may affect food consistency.",
        "choices": {
          "Accept substitute at small saving": "Buy substitute stock; adds ingredients immediately but reviews take a small hit."
        }
      },
      "staff_absence": {
        "title": "Staff are unavailable",
        "body": "You need to cover missing staff without overloading the rest of the team.",
        "choices": {
          "Cover shifts": "Use existing staff; no immediate fee, but fatigue rises and morale falls.",
          "temp worker": "Hire temporary help; improves capacity but adds hiring and weekly wages.",
          "close early": "Close early; avoid a new fee but temporarily reduce capacity."
        }
      },
      "staff_burnout": {
        "title": "Your team is burning out",
        "body": "Repeatedly operating above capacity can reduce morale and future service capacity.",
        "choices": {
          "Rest day": "Give staff a break; fatigue decreases but capacity temporarily drops.",
          "bonus": "Pay a bonus; morale improves at a cash cost.",
          "ignore": "Do nothing extra; avoid the fee, but morale falls."
        }
      },
      "temp_staff_offer": {
        "title": "Temporary staff available",
        "body": "Extra help can increase capacity for the next few weeks, but costs more.",
        "choices": {
          "Hire temp for 3 weeks": "Hire temporary staff for up to three weeks; capacity improves but payroll rises."
        }
      },
      "training_payoff": {
        "title": "Training is paying off",
        "body": "Your earlier investment in training can help the kitchen handle busy periods.",
        "choices": {
          "Use in rush": "Use the training payoff; temporarily improve capacity without a new fee."
        }
      },
      "weekday_slump": {
        "title": "Quiet weekdays",
        "body": "Demand is weak on weekdays. Consider whether to attract customers or reduce hours.",
        "choices": {
          "Run weekday deal": "Run a weekday deal; lower prices for weekday orders and temporarily attract extra demand.",
          "cut hours": "Reduce staffing by one level if possible; saves wages but reduces capacity."
        }
      },
      "viral_local_mention": {
        "title": "Local attention",
        "body": "A local mention gives you a chance to attract more customers.",
        "choices": {
          "Lean in": "Build on the attention; popularity increases more and demand gets a temporary boost.",
          "stay steady": "Grow more cautiously; popularity increases less without the extra demand boost."
        }
      },
      "promo_success_overload": {
        "title": "The rush is straining service",
        "body": "Demand is putting pressure on kitchen capacity. More orders are only useful if you can serve them.",
        "choices": {
          "Limit orders": "Stop the promotion; reduce demand pressure but give up promotional benefits.",
          "add staff": "Hire temporary staff; improve capacity but add hiring and weekly wages.",
          "push on": "Keep serving at the current pace; no new fee, but reviews take a hit."
        }
      },
      "discount_regret": {
        "title": "Discounts are hurting margins",
        "body": "Customers may expect deals. More orders can mean less profit per order.",
        "choices": {
          "End deal": "Stop the promotion; avoid future weekday discounts but lose promotional demand benefits.",
          "keep": "Keep the discount arrangement; no immediate fee, but current discount exposure continues.",
          "swap to loyalty": "Switch to loyalty stamps; remove the weekday discount and aim to build repeat demand."
        }
      },
      "catering_booking_offer": {
        "title": "Catering opportunity",
        "body": "A future group order offers revenue and a deposit, but requires stock and kitchen time.",
        "choices": {
          "Accept": "Accept the full catering order; collect a deposit now, reserve kitchen capacity next month and risk a refund if unprepared.",
          "negotiate smaller": "Accept a smaller order; collect a smaller deposit and reserve less capacity.",
          "decline": "Decline; preserve capacity but give up the booking revenue."
        }
      },
      "group_booking_walkin": {
        "title": "A group wants to dine now",
        "body": "A group offers extra sales, but accepting may use stock and disrupt regular service.",
        "choices": {
          "Accept group": "Serve up to 20 meals from available unreserved stock; earn sales but use ingredients and temporarily reduce capacity.",
          "decline": "Decline; preserve stock and capacity but forgo the group sales."
        }
      },
      "rival_promo": {
        "title": "A rival is competing on price",
        "body": "A competitor is attracting customers. Consider price changes or differentiation.",
        "choices": {
          "Match": "Cut menu prices by up to five percentage points; may attract customers but reduces earnings per meal.",
          "ignore": "Avoid a price cut; popularity falls.",
          "differentiate": "Differentiate rather than cut prices; popularity improves without changing menu prices."
        }
      },
      "rival_copies_offering": {
        "title": "A rival copies your offer",
        "body": "Another restaurant is competing for the same customers. Decide whether to respond.",
        "choices": {
          "Respond": "Respond to the competing offer; popularity improves without an upfront fee.",
          "hold": "Keep your current approach; popularity falls."
        }
      },
      "price_complaint": {
        "title": "Customers question your prices",
        "body": "Higher prices can improve earnings per meal, but customers may feel the value is worse.",
        "choices": {
          "Hold": "Keep prices unchanged; avoid sacrificing margin but reviews take a small hit.",
          "roll back": "Reset menu prices to baseline; may improve demand but can reduce earnings per order.",
          "explain value": "Explain the value to customers; reviews improve slightly without a price change."
        }
      },
      "cost_rise_notice": {
        "title": "Food costs are rising",
        "body": "Your margin is under pressure. Decide whether to raise prices, change portions or absorb the cost.",
        "choices": {
          "Raise prices": "Increase prices by up to five percentage points; protects earnings per meal but may reduce demand.",
          "shrink portions": "Reduce ingredient cost through smaller portions; reviews take a hit.",
          "absorb": "Keep prices and portions; ingredient costs rise, reducing margin."
        }
      },
      "review_blowup": {
        "title": "Customer feedback is negative",
        "body": "A poor experience can damage your reputation. Decide how to respond.",
        "choices": {
          "Respond": "Respond to the feedback; reviews improve slightly without an upfront fee.",
          "compensate": "Pay compensation; improves reviews more at an immediate cash cost.",
          "ignore": "Ignore the feedback; no immediate fee but popularity falls."
        }
      },
      "loyal_regulars_feedback": {
        "title": "Regular customers speak up",
        "body": "Satisfied customers can help build awareness or repeat visits.",
        "choices": {
          "Ask for a referral": "Ask customers to spread the word; popularity increases more without an upfront fee.",
          "thank only": "Thank the customers; popularity increases slightly."
        }
      },
      "holiday_party_rush": {
        "title": "Holiday party rush",
        "body": "The holiday period brings more potential customers, along with pressure on capacity.",
        "choices": {
          "Take bookings": "Accept more holiday demand; temporarily attracts more customers, which may strain capacity.",
          "cap at capacity": "Focus on managing capacity; temporarily improve throughput rather than stimulate extra demand."
        }
      },
      "january_cash_squeeze": {
        "title": "January cash pressure",
        "body": "Sales are slowing while expenses continue. Decide how to protect available cash.",
        "choices": {
          "Cut hours": "Reduce staffing one level if possible; save wages but reduce capacity.",
          "negotiate": "Negotiate without paying a new fee; supplier trust falls slightly.",
          "use reserve": "Release the cash reserve; more cash becomes spendable but there is less protection against shocks."
        }
      },
      "stock_clearance_choice": {
        "title": "Excess stock after the holidays",
        "body": "Lower demand may leave ingredients unused. Decide how to manage the surplus.",
        "choices": {
          "Special menu": "Run a discounted special; may help move stock but lowers revenue per meal.",
          "donate": "Donate about one fifth of stock; popularity improves but ingredients become waste expense.",
          "hold": "Keep existing stock; preserve it but remain exposed to spoilage."
        }
      },
      "hire_cost_regret": {
        "title": "Temporary staffing costs linger",
        "body": "Extra staff may no longer be needed as demand slows. Review the payroll commitment.",
        "choices": {
          "End temp": "End temporary staffing; stop future temporary wages and lose the extra capacity.",
          "keep": "Keep the current temporary arrangement; preserve its capacity while payroll continues.",
          "retrain": "Reduce fatigue through retraining; no new fee in this event, temporary staffing remains."
        }
      },
      "weekly_cost_check": {
        "title": "Weekly purchasing check",
        "body": "Review the next stock order. This is a routine check, not a new supplier failure.",
        "choices": {
          "Keep purchasing": "Keep the current purchasing plan; no immediate change.",
          "Move to lean purchasing": "Target 85% of expected base demand before extra booking stock; save cash but risk shortages.",
          "Move to standard purchasing": "Target 105% of expected base demand before extra booking stock; more buffer than lean purchasing."
        }
      },
      "service_check": {
        "title": "Service planning check",
        "body": "Review staffing. This is a routine check, not a new staff absence.",
        "choices": {
          "Keep staffing": "Keep the current staffing level; no immediate change.",
          "Add hours": "Increase staffing one level if possible; higher capacity and weekly wages.",
          "Reduce hours": "Reduce staffing one level if possible; lower wages and capacity."
        }
      }
    },
    "openingChoices": {
      "pri_underpriced": {
        "Raise best-seller price": "Raise the modeled overall price by up to five percentage points and improve blended margin; higher prices may reduce demand.",
        "Keep price": "Keep the current menu price and blended cost; margin remains under pressure.",
        "Reduce portion": "Lower ingredient cost slightly; reviews take a small hit."
      },
      "exp_inconsistent": {
        "Retrain staff": "Pay for training now; quality and capacity benefits start next month.",
        "Replace dish": "Use one available unreserved serving as a replacement if possible; reviews improve slightly.",
        "Apologize": "Improve reviews slightly without an upfront cash fee; training is still needed for lasting quality improvement."
      },
      "exp_slow_service": {
        "Adjust staffing": "Increase staffing one level if possible; improves capacity but raises weekly wages.",
        "Simplify menu": "Temporarily boost capacity; reviews take a small hit.",
        "Apologize": "Improve reviews slightly without an upfront fee; underlying capacity stays the same."
      },
      "exp_low_repeat": {
        "Start loyalty stamps": "Switch to loyalty stamps and temporarily boost demand; popularity improves.",
        "Ask for a referral": "Increase popularity without an immediate fee.",
        "Keep current plan": "Keep the current strategy; no direct change, so the underlying repeat-customer issue remains."
      }
    }
  };

  // dist/src/time.js
  var months = ["oct", "nov", "dec", "jan"];
  var vols = ["steady", "variable", "unpredictable"];
  function currentDay(s) {
    return (s.week - 1) * 7 + s.day;
  }

  // dist/src/rng.js
  var hash = (x) => {
    let h = 2166136261;
    for (const c of x)
      h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    return h >>> 0;
  };
  function draw(s, key) {
    const i = I(s);
    let t = hash(`${s.seed}:${key}`) + Math.imul((i.streams[key] ?? 0) + 1, 1831565813) | 0;
    i.streams[key] = (i.streams[key] ?? 0) + 1;
    s.rngCursor++;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }

  // dist/src/player-content.js
  var briefs = playerGuidance.briefings;
  var cards = playerGuidance.cards;
  var openings = playerGuidance.openingChoices;
  var briefing = (id) => briefs[id];
  var eventCopy = (id) => cards[id];
  function tradeoff(s, templateId, label, isOpening, id) {
    if (id === "hold")
      return "Keep the current plan. No direct change or new fee from this response; existing risks and costs remain.";
    return (isOpening ? openings[s.setup.situationId]?.[label] : void 0) ?? cards[templateId]?.choices[label] ?? "Keep operating under the current plan.";
  }
  var goalHelp = { cash_stability: "Keep cash at or above $2,000 throughout the season and avoid negative month-end balances.", service_quality: "Aim for average waits of 15 minutes or less and reviews at least 0.3 stars above the start (adjusted for already-high starting ratings).", controlled_growth: "Gain at least 15 popularity points while keeping average workload at or below 105% of capacity.", reduce_waste: "Keep waste at or below 6% of purchased and starting stock; avoid losing more than 0.1 review stars.", better_reviews: "Improve reviews by at least 0.5 stars over the season (adjusted for already-high starting ratings)." };
  var constraintHelp = { cash: "Watch available cash before spending. This selection is a focus, not an extra hard spending rule.", kitchen_capacity: "Watch demand versus the number of meals the kitchen can prepare.", staff: "Watch morale, wages and available staffing.", supplier_reliability: "Watch delivery risk and whether you have enough ingredients.", customer_awareness: "Watch popularity and demand; good reviews alone may not bring enough customers." };
  var volatilityHelp = { steady: "Smaller demand swings and fewer surprise decisions.", variable: "Moderate demand swings and more surprise decisions.", unpredictable: "Larger demand swings and more surprise decisions; forecasts are less reliable." };
  var glossary = { cash: "Money available in the bank. Buying stock reduces cash immediately, even before the stock becomes an expense.", profitMonth: "Sales earned this month minus expenses recognized this month. Profit is not the same as cash.", profitSeason: "Total recognized profit across the campaign.", stockServings: "Ingredients on hand expressed as meals you can prepare. Some may be reserved for catering.", staffMorale: "How the staff are coping, from 0 to 100. Overloading the team can lower morale.", supplierTrust: "Supplier relationship indicator, from 0 to 100. Delivery risk also depends on the scenario, volatility and backup supply.", popularity: "How well known your restaurant is, from 0 to 100. Higher popularity generally raises demand.", reviews: "Customer rating from 1 to 5 stars, affected by waiting, stock shortages, quality and price fairness.", avgWaitMinutes: "Average modeled customer wait across the season so far, not just the latest week.", wastePct: "Cumulative discarded or spoiled stock as a percentage of starting stock and purchases.", utilization: "Expected customer workload divided by service capacity. Above 100% means demand exceeds capacity; busy days can exceed capacity even when the weekly average looks safe.", cashReserve: "Cash you set aside from discretionary purchases. It is not a separate expense and does not prevent mandatory wages or rent." };
  function context(s, id) {
    const m = s.metrics, i = s.internal, p = s.plan;
    const base = `Cash $${m.cash.toLocaleString("en-US")}; reviews ${m.reviews.toFixed(1)}/5.`;
    let specific = "";
    if (/supplier|delivery/.test(id))
      specific = `Supplier trust ${m.supplierTrust}/100; ${m.stockServings} servings in stock; backup ${i.backup ? "active" : "not active"}.`;
    else if (/spoilage|stock|cost_check/.test(id))
      specific = `${m.stockServings} servings in stock; cumulative waste ${m.wastePct}%.`;
    else if (/staff|service|overload|rush|training/.test(id))
      specific = `Staffing ${p?.staffingHours ?? 3}/5; morale ${m.staffMorale}/100; season-average wait ${m.avgWaitMinutes} min.`;
    else if (/price|cost|discount|rival/.test(id))
      specific = `Current menu price adjustment ${p?.priceAdjustPct ?? 0}%; popularity ${Math.round(m.popularity)}/100.`;
    else if (/catering|booking/.test(id))
      specific = `${m.stockServings} servings in stock; staffing ${p?.staffingHours ?? 3}/5; ${s.commitments.filter((c) => c.status === "open").length} open commitments.`;
    else if (/cash/.test(id))
      specific = `Cash reserve $${p?.cashReserve ?? 0}; spendable cash $${Math.max(0, m.cash - (p?.cashReserve ?? 0))}.`;
    else
      specific = `Popularity ${Math.round(m.popularity)}/100; season-average wait ${m.avgWaitMinutes} min.`;
    return `${specific} ${base}`;
  }
  var planningHelp = { purchasing: { lean: `Buy toward ${b.cover[0] * 100}% of expected base weekly demand. Less cash tied up; greater shortage risk.`, standard: `Buy toward ${b.cover[1] * 100}% of expected base weekly demand. Small buffer; a rush can still exceed stock.`, stock_up: `Buy toward ${b.cover[2] * 100}% of expected base weekly demand. More buffer; more cash tied up and spoilage risk.` }, staffingHours: "Higher levels increase kitchen capacity and weekly wages. Peak-day capacity matters more than weekly averages.", training: `Costs $${b.trainingCost} now; capacity and quality benefits begin in a later month.`, backupSupplier: `Reduces delivery delay risk, costs $${b.backupFee} per month and raises ingredient unit cost by ${Math.round((b.backupCostMultiplier - 1) * 100)}%. Once arranged, it stays active.`, priceAdjustPct: "Changes the base menu price. Higher prices may reduce demand and reviews; lower prices reduce sales earned per meal.", promotion: { none: "No paid promotion.", weekday_deal: "Attract weekday demand but discount weekday orders by 10%.", loyalty_stamp: "Build demand gradually during the month.", local_ads: "Increase demand and awareness; make sure kitchen capacity and stock can keep up." }, promotionBudget: "Spent upfront for a selected promotion. Demand lift reaches its modeled maximum at $1,000; higher spend does not increase the lift.", cashReserve: glossary.cashReserve };

  // dist/src/state.js
  var goals = ["cash_stability", "service_quality", "controlled_growth", "reduce_waste", "better_reviews"];
  var constraints = ["cash", "kitchen_capacity", "staff", "supplier_reliability", "customer_awareness"];
  var skins = ["food_truck", "small_restaurant", "large_restaurant"];
  var copy = (x) => JSON.parse(JSON.stringify(x));
  var ok = (value) => ({ ok: true, value });
  var err = (code, message) => ({ ok: false, error: { code, message } });
  var wrong = () => err("WRONG_PHASE", "Action unavailable in this phase");
  var clamp = (x, a = 0, z = 100) => Math.max(a, Math.min(z, x));
  var I = (s) => s.internal;
  var options = (a) => a.map((id) => ({ id, label: id.replaceAll("_", " ") }));
  var catalog = { contractVersion: "1.0.0", situations: situations.map(({ id, challenge, title, summary, keywords, startingHighlights }) => ({ id, challenge, title: briefing(id).title, summary: briefing(id).body, keywords, startingHighlights: [briefing(id).startingCondition, briefing(id).mission] })), challenges: options([...new Set(situations.map((x) => x.challenge))]).map((x) => ({ ...x, keywords: x.label.split(" ") })), goals: options(goals).map((x) => ({ ...x, help: goalHelp[x.id] })), constraints: options(constraints).map((x) => ({ ...x, help: constraintHelp[x.id] })), volatilities: options(vols).map((x) => ({ ...x, help: volatilityHelp[x.id] })), scoringWeights: b.scoreWeights };
  function create(setup) {
    if (!setup || setup.contractVersion !== "1.0.0" || !situations.some((x) => x.id === setup.situationId && x.challenge === setup.challenge) || !vols.includes(setup.volatility) || !goals.includes(setup.goal) || !constraints.includes(setup.constraint) || !skins.includes(setup.skin) || typeof setup.cuisineLabel !== "string" || setup.seed !== void 0 && (!Number.isInteger(setup.seed) || setup.seed < 0 || setup.seed > 4294967295))
      return err("INVALID_SETUP", "Invalid scenario");
    const seed = setup.seed ?? hash(JSON.stringify([setup.contractVersion, setup.situationId, setup.challenge, setup.goal, setup.constraint, setup.volatility]));
    const m = { cash: b.cash, popularity: 50, reviews: 4, profitMonth: 0, profitSeason: 0, stockServings: 0, staffMorale: 70, supplierTrust: 70, avgWaitMinutes: 0, wastePct: 0 };
    const id = setup.situationId;
    if (id === "sup_unreliable")
      m.supplierTrust = 45;
    if (id === "sup_spoilage") {
      m.cash -= 2500;
      m.stockServings = 714;
    }
    if (id === "pro_discount_habit")
      m.popularity = 60;
    if (id === "pro_unknown") {
      m.popularity = 25;
      m.reviews = 4.5;
    }
    if (id === "sta_turnover")
      m.staffMorale = 40;
    if (id === "pri_sensitive")
      m.reviews = 4.2;
    if (id === "exp_slow_service")
      m.reviews = 3.7;
    const internal = { start: copy(m), monthStart: copy(m), queue: 0, fatigue: 0, training: false, count: 0, days: 0, waits: 0, waste: 0, bought: 0, used: 0, initialStock: m.stockServings, shock: 0, crisis: false, minCash: m.cash, util: 0, streams: {}, seen: [], backup: false, costFactor: id === "pri_cost_rise" ? 0.39 : id === "pri_underpriced" ? 0.35 + 0.3 * 0.65 * 0.55 : b.cost, capacityFactor: id === "sta_peak_slow" ? 0.9 : id === "exp_slow_service" ? 0.95 : 1, demandFactor: 1, wageFactor: id === "sta_turnover" ? 1.05 : 1, quality: id === "exp_inconsistent" ? 0.12 : 0, weekWait: 0, weekStockouts: 0, weekUtil: 0, monthEvents: 0, remainder: 0, delay: false, tempUntil: 0, fixedPrice: false, discount: id === "pro_discount_habit", inventoryValue: id === "sup_spoilage" ? 3500 : 0, trainingMonth: -1, arrivalHistory: [], demandHistory: [], weeklyUtil: [], weeklyReviews: [m.reviews], capacityUntil: 0, capacityBoost: 0, promoUntil: 0, adjustmentUsed: [], eventTimes: {}, positiveEvents: 0, eventCount: 0, eventOccurrences: {}, cateringReserved: 0, deliveredWeek: false };
    return ok({ contractVersion: "1.0.0", campaignId: `c_${seed.toString(16)}`, runNumber: 1, setup: copy(setup), seed, rngCursor: 0, month: "oct", week: 1, day: 1, phase: "forecast", metrics: m, commitments: [], ledger: [], decisionHistory: [], availableAdjustments: [], monthReviews: [], internal });
  }

  // dist/src/ledger.js
  function ledger(s, kind, cash, profit, cause) {
    cash = Math.round(cash) || 0;
    profit = Math.round(profit) || 0;
    s.ledger.push({ id: `l${s.ledger.length + 1}`, month: s.month, week: s.week, day: s.day, kind, cashDelta: cash, profitDelta: profit, cause });
    s.metrics.cash += cash;
    s.metrics.profitMonth += profit;
    s.metrics.profitSeason += profit;
    I(s).minCash = Math.min(I(s).minCash, s.metrics.cash);
  }
  var spend = (s) => Math.max(0, s.metrics.cash - (s.plan?.cashReserve ?? 0));

  // dist/src/reputation.js
  function activeTraining(s) {
    return I(s).training && months.indexOf(s.month) > I(s).trainingMonth;
  }
  function revChange(s, x) {
    s.metrics.reviews = Math.round(clamp(s.metrics.reviews + x, 1, 5) * 10) / 10;
  }
  function popChange(s, x) {
    s.metrics.popularity = clamp(s.metrics.popularity + x);
  }
  function updateWeeklyReputation(s) {
    const i = I(s), m = s.metrics, p = s.plan;
    const satisfaction = b.satisfactionBase - b.waitPenalty * Math.max(0, i.weekWait / 7 - b.goalThresholds.wait) - b.stockoutPenalty * i.weekStockouts / 7 - b.qualityPenalty * (activeTraining(s) ? 0 : i.quality) + (activeTraining(s) ? b.trainingReviewBonus : 0) - b.highPricePenalty * Math.max(0, p.priceAdjustPct - b.fairPriceThreshold) + b.discountFairness * Math.max(0, -p.priceAdjustPct);
    m.reviews = Math.round(clamp(m.reviews + b.reviewSmoothing * (satisfaction - m.reviews), 1, 5) * 10) / 10;
    ledger(s, "event", 0, 0, `Weekly service: wait ${Math.round(i.weekWait / 7)} minutes, stockouts ${i.weekStockouts} days, reviews ${m.reviews}`);
    i.weeklyReviews.push(m.reviews);
    i.weeklyUtil.push(i.weekUtil / 7);
    m.popularity = clamp(m.popularity + (p.promotion === "none" ? 0 : b.promoWeeklyPopularity * Math.min(1, p.promotionBudget / b.promoFullBudget)) + b.popularityReviewFactor * (m.reviews - b.popularityReviewNeutral) / b.popularityReviewScale - (s.setup.situationId === "exp_low_repeat" ? 2 * b.popularityDecay : b.popularityDecay));
    m.staffMorale = clamp(m.staffMorale + (i.weekUtil / 7 > b.utilisationThreshold ? -b.moralePenalty : p.staffingHours >= 4 && i.weekUtil / 7 < b.moraleBonusUtilisation ? b.moraleBonus : 0));
    m.supplierTrust = clamp(m.supplierTrust + (i.delay ? 0 : b.trustGain));
    i.fatigue = clamp(i.fatigue + (i.weekUtil / 7 > b.utilisationThreshold ? b.fatigueChange : -b.fatigueChange), 0, 1);
  }

  // dist/src/inventory.js
  var cost = (s) => b.ticket * I(s).costFactor * (I(s).backup ? b.backupCostMultiplier : 1);
  function buy(s, n, cause = "Stock purchase", budget = spend(s)) {
    const i = I(s);
    const limit = Math.min(spend(s), budget), unitCost = cost(s);
    n = Math.max(0, Math.min(Math.round(n), Math.floor((limit + 0.5) / unitCost)));
    while (n > 0 && Math.round(n * unitCost) > limit)
      n--;
    const amount = Math.round(n * unitCost);
    s.metrics.stockServings += n;
    i.bought += n;
    i.inventoryValue += amount;
    ledger(s, "ingredients_bought", -amount, 0, cause);
    return amount;
  }
  function consume(s, n, waste = false, cause = waste ? "Spoilage" : "Ingredients served") {
    const i = I(s);
    n = Math.min(s.metrics.stockServings, Math.max(0, Math.round(n)));
    const amount = s.metrics.stockServings ? Math.round(i.inventoryValue * n / s.metrics.stockServings) : 0;
    i.inventoryValue -= amount;
    s.metrics.stockServings -= n;
    if (waste)
      i.waste += n;
    else
      i.used += n;
    ledger(s, waste ? "waste" : "ingredients_used", 0, -amount, cause);
  }

  // dist/src/events/templates.js
  var positiveIds = ["backup_supplier_offer", "delivery_substitute_offer", "temp_staff_offer", "training_payoff", "viral_local_mention", "catering_booking_offer", "group_booking_walkin", "loyal_regulars_feedback"];
  function goalRelevant(s, id) {
    return { cash_stability: /supplier|price|cost|cash|discount/, service_quality: /staff|training|overload|review/, controlled_growth: /promo|viral|rival|booking/, reduce_waste: /spoilage|stock|supplier/, better_reviews: /review|regulars|training|quality/ }[s.setup.goal].test(id);
  }

  // dist/src/demand.js
  function demand(s) {
    const p = s.plan, i = I(s);
    return b.demand * b.season[months.indexOf(s.month)][s.week - 1] * Math.pow(1 + (p?.priceAdjustPct ?? 0) / 100, s.setup.situationId === "pri_sensitive" ? -b.sensitiveElasticity : -b.priceElasticity) * (b.popularityBase + b.popularityMultiplier * s.metrics.popularity / 100) * i.demandFactor;
  }

  // dist/src/events/eligibility.js
  function eligible(s, id) {
    const i = I(s), m = s.metrics, p = s.plan, avg = i.weekUtil / Math.max(1, s.day), last = i.weeklyReviews.at(-3) ?? i.start.reviews;
    return !!{ supplier_delay_warning: ["oct", "nov", "dec"].includes(s.month) && m.supplierTrust < 65 && !i.backup, supplier_price_hike: ["nov", "dec"].includes(s.month) && !i.fixedPrice, backup_supplier_offer: i.seen.includes("supplier_delay_warning") && !i.backup, supplier_early_payment_demand: m.cash < 4e3 && (p.purchasing === "stock_up" || s.commitments.some((c) => c.status === "open" && c.kind === "supplier_contract")), spoilage_risk: m.stockServings > demand(s) * 1.3 && avg < 0.85, delivery_substitute_offer: i.delay, staff_absence: m.staffMorale < 50, staff_burnout: i.weeklyUtil.slice(-2).length === 2 && i.weeklyUtil.slice(-2).every((x) => x > 1.05), temp_staff_offer: s.month === "dec" || i.seen.includes("staff_absence") || i.seen.includes("staff_burnout"), training_payoff: i.trainingMonth === 0 && s.month === "dec", weekday_slump: s.day <= 4 && avg < 0.6, viral_local_mention: true, promo_success_overload: p.promotion !== "none" && avg > 1.1, discount_regret: i.discount || p.promotion === "weekday_deal" && p.promotionBudget > 0, catering_booking_offer: ["nov", "dec"].includes(s.month), group_booking_walkin: s.day >= 5, rival_promo: p.priceAdjustPct > 0, rival_copies_offering: p.promotion === "loyalty_stamp" || p.priceAdjustPct > 8, price_complaint: p.priceAdjustPct > 8 && m.reviews < i.monthStart.reviews, cost_rise_notice: i.costFactor > b.cost && !i.fixedPrice, review_blowup: last - m.reviews >= 0.3 - 1e-9, loyal_regulars_feedback: m.reviews >= 4.3, holiday_party_rush: s.month === "dec" && [2, 3].includes(s.week), january_cash_squeeze: s.month === "jan" && m.cash < 4e3 && s.commitments.some((c) => c.status === "open"), stock_clearance_choice: s.month === "jan" && m.stockServings > demand(s), hire_cost_regret: s.month === "jan" && i.tempUntil > i.days, weekly_cost_check: i.days >= 2, service_check: i.days >= 2 }[id];
  }

  // dist/src/events/quotes.js
  function quoteChoice(s, id, label) {
    const l = label.toLowerCase(), v = vols.indexOf(s.setup.volatility), i = I(s);
    let units = 0, charge = 0, hint = "No immediate cash cost", reason;
    if (/emergency stock/.test(l))
      units = Math.floor(b.eventCosts.emergencyStock * b.eventImpact[v] / cost(s));
    else if (id === "delivery_substitute_offer" && /accept substitute/.test(l))
      units = Math.ceil(demand({ ...s, week: Math.floor((i.days - 1) % 28 / 7) + 1 }) * b.eventCosts.substituteCover);
    else if (/sign|lock price|bonus|compensate|pay now|hire|add staff|temp worker/.test(l))
      charge = b.eventCosts.standardResponse;
    else if (/retrain staff/.test(l))
      charge = b.trainingCost;
    if (units > 0)
      charge = Math.round(units * cost(s));
    if (id === "supplier_delay_warning" && /sign/.test(l) && s.setup.situationId === "sup_single" && s.month === "oct" && !i.backup)
      reason = "Backup supplier is not available yet";
    if (/hire|add staff|temp worker/.test(l) && i.tempUntil > i.days)
      reason = "Temporary staff already active";
    if (charge > spend(s))
      reason = "Not enough spendable cash";
    if (charge)
      hint = `Costs $${charge} now`;
    const details = units > 0 ? `Adds ${units} servings to inventory.` : /hire|add staff|temp worker/.test(l) ? `Extra staffing for up to 3 weeks; $${b.tempWeeklyWages} per week.` : /sign/.test(l) ? `Backup supply reduces delivery risk; recurring monthly fee $${b.backupFee}.` : /retrain staff/.test(l) ? "Training improves capacity and quality after this month." : id === "catering_booking_offer" && /accept|negotiate/.test(l) ? `Deposit now, kitchen capacity reserved next month; balance on delivery.` : void 0;
    return { charge, units, hint, details, enabled: !reason, reason };
  }

  // dist/src/events/director.js
  function card(s) {
    const i = I(s), v = vols.indexOf(s.setup.volatility), day = currentDay(s);
    if (i.monthEvents >= v + 2)
      return;
    const situation = situations.find((x) => x.id === s.setup.situationId);
    const openingId = situation.openingTemplateId;
    const isOpening = s.month === "oct" && i.monthEvents === 0 && day === situation.openingDay;
    let id;
    if (isOpening) {
      id = openingId;
      if (id === "supplier_delay_warning" && i.backup)
        id = void 0;
      if (id === "supplier_price_hike" && i.fixedPrice)
        id = void 0;
    } else if (!(s.month === "oct" && day <= situation.openingDay) && day >= [8, 4, 2][v] && day % [10, 7, 5][v] === 0) {
      const pool = events.filter((e2) => eligible(s, e2.id) && (i.eventOccurrences[e2.id] ?? 0) < (e2.id === "supplier_delay_warning" ? 3 : 28) && (i.eventTimes[e2.id] === void 0 || i.days - i.eventTimes[e2.id] >= (["weekly_cost_check", "service_check"].includes(e2.id) ? 7 : 42)) && (!i.seen.includes(e2.id) || ["viral_local_mention", "group_booking_walkin", "supplier_delay_warning", "weekly_cost_check", "service_check"].includes(e2.id)));
      const pos = pool.filter((e2) => positiveIds.includes(e2.id)), neg = pool.filter((e2) => !positiveIds.includes(e2.id) && !["weekly_cost_check", "service_check"].includes(e2.id)), neutral = pool.filter((e2) => ["weekly_cost_check", "service_check"].includes(e2.id));
      if (!pool.length)
        return;
      const drawValue = draw(s, "events");
      const target = b.positiveShare[v];
      const choosePositive = drawValue < target;
      const preferred = choosePositive ? pos : neg;
      const chosen = preferred.length ? preferred : neutral.length ? neutral : pool;
      const frac = choosePositive ? drawValue / target : (drawValue - target) / (1 - target);
      if (chosen.length) {
        const weights = chosen.map((e2) => (e2.id === openingId ? 2 : 1) * (goalRelevant(s, e2.id) ? 1.5 : 1) * (i.seen.includes(e2.id) ? 0.5 : 1));
        let position = frac * weights.reduce((a, b2) => a + b2, 0);
        for (let k = 0; k < chosen.length; k++) {
          position -= weights[k];
          if (position <= 0 || k === chosen.length - 1) {
            id = chosen[k].id;
            break;
          }
        }
      }
    }
    if (!id)
      return;
    if (isOpening)
      draw(s, "events");
    const e = events.find((x) => x.id === id);
    if (!e)
      return;
    const labels = isOpening && situation.openingChoices.length ? situation.openingChoices : e.choices;
    const choices = labels.map((label, k) => {
      const q = quoteChoice(s, id, label);
      return { id: `choice_${k}`, label, detail: tradeoff(s, id, label, isOpening, `choice_${k}`), hints: [q.hint, ...q.details ? [q.details] : []], enabled: q.enabled, ...q.reason ? { disabledReason: q.reason } : {} };
    });
    choices.push({ id: "hold", label: "Keep current plan", detail: tradeoff(s, id, "Keep current plan", isOpening, "hold"), hints: ["No immediate cash cost"], enabled: true });
    s.availableAdjustments = [];
    s.pendingDecision = { eventId: `e${i.days}_${id}`, templateId: id, title: isOpening ? briefing(s.setup.situationId).title : eventCopy(id).title, body: isOpening ? `${situation.opening}. ${briefing(s.setup.situationId).body}` : eventCopy(id).body, whyNow: `${isOpening ? "Opening situation. " : ""}${context(s, id)}`, urgency: "important", choices };
    i.seen.push(id);
    i.eventTimes[id] = i.days;
    i.monthEvents++;
    i.eventCount++;
    i.eventOccurrences[id] = (i.eventOccurrences[id] ?? 0) + 1;
    i.positiveEvents += Number(positiveIds.includes(id));
    s.phase = "awaiting_choice";
  }

  // dist/src/capacity.js
  function dailyCapacity(s) {
    const i = I(s), p = s.plan;
    return Math.max(1, Math.floor(b.capacity / 7 * b.capacityFactors[p.staffingHours - 1] * i.capacityFactor * (1 - b.fatigueCapacityFactor * i.fatigue) * (activeTraining(s) ? b.trainingCapacityMultiplier : 1) * (i.tempUntil > i.days ? b.tempCapacityMultiplier : 1) * (i.capacityUntil > i.days ? 1 + i.capacityBoost : 1) * (1 - Math.min(0.5, s.commitments.filter((c) => c.kind === "catering_booking" && c.status === "open" && c.dueMonth === s.month && c.dueWeek === s.week).reduce((a, c) => a + c.capacityImpactPct / 100, 0)))));
  }

  // dist/src/finance.js
  function recordOrderRevenue(s, served) {
    const p = s.plan;
    ledger(s, "revenue", served * b.ticket * (1 + p.priceAdjustPct / 100) * (p.promotion === "weekday_deal" && s.day <= 4 ? 1 - b.weekdayDealDiscount : 1), served * b.ticket * (1 + p.priceAdjustPct / 100) * (p.promotion === "weekday_deal" && s.day <= 4 ? 1 - b.weekdayDealDiscount : 1), "Customer orders");
  }
  function chargeWeeklyCosts(s) {
    const i = I(s), p = s.plan, m = s.metrics;
    ledger(s, "wages", -b.wages * b.wageFactors[p.staffingHours - 1] * i.wageFactor, -b.wages * b.wageFactors[p.staffingHours - 1] * i.wageFactor, "Weekly wages");
    if (i.tempUntil >= i.days)
      ledger(s, "wages", -b.tempWeeklyWages, -b.tempWeeklyWages, "Temporary staff wages");
    if (s.week === 1)
      ledger(s, "rent", -b.rent, -b.rent, "Monthly rent");
    ledger(s, "other", -b.fixed / 4, -b.fixed / 4, "Other fixed costs");
    if (m.cash < 0)
      ledger(s, "other", -b.overdraftFee, -b.overdraftFee, "Overdraft fee");
  }

  // dist/src/scenes.js
  function step(s) {
    const i = I(s), m = s.metrics, p = s.plan, v = vols.indexOf(s.setup.volatility);
    if (s.day === 1) {
      const u = Math.max(1e-12, draw(s, "demand"));
      i.shock = clamp(Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * draw(s, "demand")) * b.sigma[v], -2.5 * b.sigma[v], 2.5 * b.sigma[v]);
      i.delay = draw(s, "supplier") < (s.setup.situationId === "sup_unreliable" ? b.supplierDelay[1] : b.supplierDelay[0]) * b.supplierVolatility[v] * (i.backup ? b.backupDelayMultiplier : 1);
      i.cateringReserved = 0;
      i.deliveredWeek = false;
      const due = s.commitments.filter((c) => c.status === "open" && c.kind === "catering_booking" && c.dueMonth === s.month && c.dueWeek === s.week);
      const cateringStock = due.reduce((a, c) => a + Math.round(c.capacityImpactPct * b.capacity / 100), 0);
      if (!i.delay)
        buy(s, demand(s) * b.cover[["lean", "standard", "stock_up"].indexOf(p.purchasing)] + cateringStock - m.stockServings);
      i.cateringReserved = Math.min(cateringStock, m.stockServings);
      i.weekWait = 0;
      i.weekStockouts = 0;
      i.weekUtil = 0;
    }
    i.demandHistory.push(demand(s) * (1 + i.shock));
    let promo = p.promotion === "local_ads" ? b.localAdsLift : p.promotion === "loyalty_stamp" ? b.loyaltyLift[s.week - 1] : p.promotion === "weekday_deal" && s.day <= 4 ? b.weekdayDealLift : 0;
    let weight = b.days[s.day - 1];
    if (s.setup.situationId === "sta_weekend")
      weight *= s.day >= 5 ? 1.2 : (1 - 0.57 * 1.2) / 0.43;
    const raw = demand(s) * weight * (1 + i.shock) * (1 + promo * Math.min(1, p.promotionBudget / b.promoFullBudget) * (s.setup.situationId === "pro_discount_habit" ? 1.2 : 1) + (i.promoUntil > i.days ? 0.1 : 0)) * (s.setup.situationId === "pro_quiet_weekdays" && s.day <= 4 ? 0.75 : 1) + i.remainder;
    const arrivals = Math.floor(raw);
    i.arrivalHistory.push(arrivals);
    i.remainder = raw - arrivals;
    const load = arrivals + i.queue;
    const cap = dailyCapacity(s);
    const served = Math.min(load, cap, Math.max(0, m.stockServings - i.cateringReserved)), unserved = load - served;
    const walk = Math.max(Math.round(unserved * b.walkAwayShare), unserved - b.queueLimit);
    i.queue = unserved - walk;
    const util = load / cap, wait = Math.round(b.baseWait + b.waitFactor * Math.max(0, util - b.waitThreshold) ** b.waitExponent);
    i.weekUtil += util;
    i.util += util;
    i.weekWait += wait;
    i.waits += wait;
    i.days++;
    const stockout = Number(m.stockServings - i.cateringReserved < load);
    i.weekStockouts += stockout;
    (i.serviceLog ?? (i.serviceLog = [])).push([i.days, arrivals, served, walk, wait, cap, load, stockout]);
    recordOrderRevenue(s, served);
    consume(s, served);
    m.avgWaitMinutes = Math.round(i.waits / i.days);
    const snap = { month: s.month, week: s.week, day: s.day, arrivalGroups: Math.min(12, Math.ceil(arrivals / 5)), queueLength: i.queue, waitMinutes: wait, occupiedSlots: Math.min(12, Math.ceil(served / 6)), totalSlots: 12, unavailableDishes: m.stockServings === 0 ? ["Daily special"] : [], backlogStations: util > 1 ? ["cooking"] : [], departures: [{ reaction: "happy", count: served }, { reaction: "left_waiting", count: walk }] };
    if (s.day === 7) {
      for (const c of s.commitments.filter((c2) => c2.status === "open" && c2.dueMonth === s.month && c2.dueWeek === s.week)) {
        if (c.kind === "catering_booking") {
          const need = Math.round(c.capacityImpactPct * b.capacity / 100);
          c.status = i.cateringReserved >= need && p.staffingHours >= 3 ? "met" : "failed";
          if (c.status === "met") {
            consume(s, need, false, "Catering ingredients");
            i.cateringReserved -= need;
            ledger(s, "revenue", c.cashImpact - Math.round(c.cashImpact * 0.25), c.cashImpact, c.title);
          } else {
            revChange(s, -0.3);
            m.supplierTrust = clamp(m.supplierTrust - 5);
            ledger(s, "event", -Math.round(c.cashImpact * 0.25), 0, "Refund catering deposit");
          }
        } else
          c.status = "met";
      }
      i.cateringReserved = 0;
      const spoiled = Math.round(m.stockServings * b.spoilageRate * b.perishableShare);
      consume(s, spoiled, true);
      m.wastePct = Math.round(100 * i.waste / Math.max(1, i.bought + i.initialStock));
      chargeWeeklyCosts(s);
      updateWeeklyReputation(s);
    }
    return snap;
  }

  // dist/src/explanations.js
  function review(s) {
    const i = I(s), m = s.metrics, entries = s.ledger.filter((x) => x.month === s.month);
    const explanations = ["cash", "profit"].map((metric) => {
      const key = metric === "cash" ? "cashDelta" : "profitDelta";
      const groups = /* @__PURE__ */ new Map();
      for (const e of entries)
        if (e[key])
          groups.set(e.cause, [...groups.get(e.cause) ?? [], e]);
      const causes = [...groups].map(([label, es]) => ({ label, amount: es.reduce((a, e) => a + e[key], 0), ledgerIds: es.map((e) => e.id) })).sort((a, b2) => Math.abs(b2.amount) - Math.abs(a.amount)).slice(0, 3);
      return { id: `${s.month}_${metric}`, metric, summary: `${metric === "cash" ? "Cash" : "Profit"} ${metric === "cash" ? m.cash - i.monthStart.cash >= 0 ? "rose" : "fell" : m.profitMonth >= 0 ? "was positive" : "was negative"} by $${Math.abs(metric === "cash" ? m.cash - i.monthStart.cash : m.profitMonth)}${causes.length ? " mainly reflecting " + causes.map((c) => c.label).join(", ") : ""}.`, causes };
    });
    for (const [metric, before, after, filter] of [
      ["reviews", i.monthStart.reviews, m.reviews, (e) => e.cause.startsWith("Weekly service:")],
      ["popularity", i.monthStart.popularity, m.popularity, (e) => e.kind === "promotion" || e.cause.startsWith("Weekly service:") || e.cause.startsWith("Decision:")],
      ["waste", i.monthStart.wastePct, m.wastePct, (e) => e.kind === "waste"],
      ["wait", i.monthStart.avgWaitMinutes, m.avgWaitMinutes, (e) => e.cause.startsWith("Weekly service:")]
    ]) {
      if (before === after)
        continue;
      const es = entries.filter(filter).slice(-3);
      if (es.length)
        explanations.push({ id: `${s.month}_${metric}`, metric, summary: `${{ reviews: "Customer rating", popularity: "Restaurant awareness", waste: "Cumulative waste share", wait: "Season-average wait time" }[metric]} changed from ${before.toFixed(1)} to ${after.toFixed(1)}${metric === "waste" ? "%" : metric === "wait" ? " minutes" : metric === "reviews" ? " stars" : " points"}. Related recorded activity is shown below; these records are not a counterfactual estimate.`, causes: es.map((e) => ({ label: e.cause, ledgerIds: [e.id] })) });
    }
    s.monthReviews.push({ month: s.month, revenue: entries.filter((e) => e.kind === "revenue").reduce((a, e) => a + e.profitDelta, 0), profit: m.profitMonth, cashStart: i.monthStart.cash, cashEnd: m.cash, popularityStart: i.monthStart.popularity, popularityEnd: m.popularity, reviewsStart: i.monthStart.reviews, reviewsEnd: m.reviews, explanations, carriedForward: copy(s.commitments.filter((c) => c.status === "open")), nextMonthRisks: [...m.cash < 2e3 ? ["Cash is below $2,000. Protect funds for essential stock and bills."] : [], ...m.avgWaitMinutes > 15 ? ["Season-average wait exceeds 15 minutes. Compare busy-day demand with capacity before setting staffing."] : [], ...m.supplierTrust < 65 && !i.backup ? ["Supplier trust is low. A delayed delivery may cause shortages."] : [], ...m.wastePct > 6 ? ["Cumulative waste exceeds 6%. Review stock coverage and remaining ingredients."] : [], ...s.month === "nov" ? ["December is the busiest month. Plan for peak days and any catering commitments."] : s.month === "dec" ? ["January demand slows. Review staffing and stock purchases before paying for excess capacity."] : []] });
    i.crisis || (i.crisis = m.cash < 0);
    s.availableAdjustments = [];
    s.phase = "month_review";
  }

  // dist/src/decision-feedback.js
  function changes(before, after) {
    const a = I(before), z = I(after), p = before.plan, q = after.plan, out = [];
    const add = (label, x, y, unit = "") => {
      if (x !== y)
        out.push({ label, before: x, after: y, unit });
    };
    for (const [k, label, unit] of [["cash", "Cash", "$"], ["profitMonth", "Month profit", "$"], ["stockServings", "Stock", " servings"], ["reviews", "Reviews", " stars"], ["popularity", "Popularity", " points"], ["staffMorale", "Staff morale", " points"], ["supplierTrust", "Supplier trust", " points"]])
      add(label, before.metrics[k], after.metrics[k], unit);
    add("Menu price adjustment", p.priceAdjustPct, q.priceAdjustPct, "%");
    add("Staffing level", p.staffingHours, q.staffingHours, "/5");
    add("Purchasing", p.purchasing, q.purchasing);
    add("Promotion", p.promotion, q.promotion);
    add("Cash reserve", p.cashReserve, q.cashReserve, "$");
    add("Spendable cash", spend(before), spend(after), "$");
    add("Estimated daily kitchen capacity", dailyCapacity(before), dailyCapacity(after), " meals");
    add("Base weekly wages", Math.round(b.wages * b.wageFactors[p.staffingHours - 1] * a.wageFactor), Math.round(b.wages * b.wageFactors[q.staffingHours - 1] * z.wageFactor), "$");
    add("Ingredient cost per serving", Number(cost(before).toFixed(2)), Number(cost(after).toFixed(2)), "$");
    add("Backup supply", a.backup ? "Active" : "Inactive", z.backup ? "Active" : "Inactive");
    add("Training arranged", a.training ? "Yes" : "No", z.training ? "Yes" : "No");
    add("Fixed price agreement", a.fixedPrice ? "Yes" : "No", z.fixedPrice ? "Yes" : "No");
    add("Temporary staffing days remaining", Math.max(0, a.tempUntil - a.days), Math.max(0, z.tempUntil - z.days), " days");
    add("Temporary demand boost days remaining", Math.max(0, a.promoUntil - a.days), Math.max(0, z.promoUntil - z.days), " days");
    add("Fatigue", Math.round(a.fatigue * 100), Math.round(z.fatigue * 100), "%");
    add("Open commitments", before.commitments.filter((c) => c.status === "open").length, after.commitments.filter((c) => c.status === "open").length);
    return out;
  }
  var display = (v, u) => typeof v === "number" ? u === "$" ? `${v < 0 ? "-" : ""}$${Math.abs(v).toLocaleString("en-US")}` : `${Number(v.toFixed(2))}${u}` : v.replaceAll("_", " ");
  function feedback(before, after, detail) {
    const impacts = changes(before, after);
    return `${impacts.length ? impacts.map((x) => `${x.label}: ${display(x.before, x.unit)} \u2192 ${display(x.after, x.unit)}`).join("; ") + "." : "No immediate change to tracked metrics or plan."} ${detail} Future sales, waits and reviews depend on actual demand and operations.`;
  }

  // dist/src/events/effects.js
  function resolveChoice(s, eventId, choiceId) {
    if (s.phase !== "awaiting_choice")
      return wrong();
    const c = s.pendingDecision?.choices.find((c2) => c2.id === choiceId && c2.enabled);
    if (!c || s.pendingDecision?.eventId !== eventId)
      return err("UNKNOWN_CHOICE", "Invalid choice");
    const before = s;
    s = copy(s);
    const d = s.pendingDecision, i = I(s), label = c.label.toLowerCase();
    const quote = quoteChoice(s, d.templateId, c.label), charge = quote.charge;
    if (!quote.enabled)
      return err("UNKNOWN_CHOICE", "Insufficient cash");
    const m = s.metrics, p = s.plan, id = d.templateId;
    let actual = charge;
    if (quote.units > 0) {
      actual = buy(s, quote.units, /emergency stock/.test(label) ? "Emergency stock purchase" : "Substitute delivery", charge);
    } else if (charge)
      ledger(s, "event", -charge, -charge, c.label);
    const impact = b.eventImpact[vols.indexOf(s.setup.volatility)];
    const boost = (x, days = 7) => {
      i.capacityBoost = x * impact;
      i.capacityUntil = i.days + days;
    };
    const hire = () => {
      i.tempUntil = Math.min(112, i.days + b.tempDurationDays);
      const dueDay = i.tempUntil - 1;
      const due = months[Math.floor(dueDay / 28)];
      const dueWeek = Math.floor(dueDay % 28 / 7) + 1;
      for (const c2 of s.commitments)
        if (c2.kind === "hiring" && c2.status === "open")
          c2.status = "cancelled";
      s.commitments.push({ id: `hire_${i.days}`, kind: "hiring", title: "Temporary staff", dueMonth: due, dueWeek, cashImpact: -b.tempWeeklyWages * 3, capacityImpactPct: 0, status: "open" });
    };
    const backup = () => {
      i.backup = true;
      s.commitments.push({ id: `backup_${i.days}`, kind: "supplier_contract", title: "Backup supplier agreement", dueMonth: s.month, dueWeek: s.week, cashImpact: 0, capacityImpactPct: 0, status: "met" });
    };
    if (choiceId !== "hold" && d.whyNow.startsWith("Opening situation.") && s.setup.situationId === "pri_underpriced") {
      if (label === "raise best-seller price") {
        p.priceAdjustPct = Math.min(15, p.priceAdjustPct + 5);
        i.costFactor = b.cost + 0.3 * 0.65 * 0.35;
      } else if (label === "reduce portion") {
        i.costFactor *= 0.97;
        revChange(s, -0.1 * impact);
      }
    } else if (choiceId !== "hold" && d.whyNow.startsWith("Opening situation.") && s.setup.situationId === "exp_inconsistent") {
      if (label === "retrain staff") {
        if (!i.training)
          i.trainingMonth = months.indexOf(s.month);
        i.training = true;
      } else if (label === "replace dish") {
        if (m.stockServings > i.cateringReserved)
          consume(s, 1, true, "Replacement dish");
        revChange(s, 0.1 * impact);
      } else if (label === "apologize")
        revChange(s, 0.1 * impact);
    } else if (choiceId !== "hold" && d.whyNow.startsWith("Opening situation.") && s.setup.situationId === "exp_low_repeat") {
      if (label === "start loyalty stamps") {
        p.promotion = "loyalty_stamp";
        i.promoUntil = i.days + 7;
        popChange(s, 2 * impact);
      } else if (label === "ask for a referral")
        popChange(s, 4 * impact);
    } else if (choiceId !== "hold" && d.whyNow.startsWith("Opening situation.") && s.setup.situationId === "exp_slow_service") {
      if (label === "adjust staffing")
        p.staffingHours = Math.min(5, p.staffingHours + 1);
      else if (label === "simplify menu") {
        boost(0.05);
        revChange(s, -0.1 * impact);
      } else if (label === "apologize")
        revChange(s, 0.1 * impact);
    } else if (choiceId !== "hold")
      switch (id) {
        case "supplier_delay_warning":
          if (/sign/.test(label))
            backup();
          if (/simplify/.test(label)) {
            boost(0.05);
            revChange(s, -0.1 * impact);
          }
          break;
        case "supplier_price_hike":
          if (/lock/.test(label)) {
            i.fixedPrice = true;
            s.commitments.push({ id: `fixed_${i.days}`, kind: "supplier_contract", title: "Fixed price agreement", dueMonth: "jan", dueWeek: 4, cashImpact: 0, capacityImpactPct: 0, status: "open" });
          } else if (/switch/.test(label))
            m.supplierTrust = clamp(m.supplierTrust - 5);
          else
            i.costFactor *= 1.05;
          break;
        case "backup_supplier_offer":
          if (label === "sign")
            backup();
          break;
        case "supplier_early_payment_demand":
          if (label === "pay now")
            m.supplierTrust = clamp(m.supplierTrust + 5);
          else if (label === "negotiate")
            m.supplierTrust = clamp(m.supplierTrust - 2);
          else
            p.purchasing = "lean";
          break;
        case "spoilage_risk":
        case "stock_clearance_choice":
          if (/donate/.test(label)) {
            consume(s, Math.round(m.stockServings * 0.2), true, "Donated excess inventory");
            popChange(s, 2 * impact);
          } else if (/discount|special/.test(label)) {
            p.promotion = "weekday_deal";
            i.promoUntil = i.days + 7;
            p.priceAdjustPct = Math.max(-10, p.priceAdjustPct - 5);
          }
          break;
        case "delivery_substitute_offer":
          revChange(s, -0.1 * impact);
          break;
        case "staff_absence":
          if (/temp/.test(label))
            hire();
          else if (/cover/.test(label)) {
            i.fatigue = clamp(i.fatigue + 0.1, 0, 1);
            m.staffMorale = clamp(m.staffMorale - 5);
          } else
            boost(-0.15);
          break;
        case "staff_burnout":
          if (/rest/.test(label)) {
            boost(-0.1, 2);
            i.fatigue = clamp(i.fatigue - 0.15, 0, 1);
          } else if (/bonus/.test(label))
            m.staffMorale = clamp(m.staffMorale + 10);
          else
            m.staffMorale = clamp(m.staffMorale - 8);
          break;
        case "temp_staff_offer":
          hire();
          break;
        case "training_payoff":
          boost(0.05);
          break;
        case "weekday_slump":
          if (/deal/.test(label)) {
            p.promotion = "weekday_deal";
            i.promoUntil = i.days + 7;
          } else
            p.staffingHours = Math.max(1, p.staffingHours - 1);
          break;
        case "viral_local_mention":
          popChange(s, (/lean/.test(label) ? 5 : 2) * impact);
          if (/lean/.test(label))
            i.promoUntil = i.days + 7;
          break;
        case "promo_success_overload":
          if (/limit/.test(label)) {
            i.promoUntil = 0;
            p.promotion = "none";
          } else if (/add/.test(label))
            hire();
          else
            revChange(s, -0.2 * impact);
          break;
        case "discount_regret":
          if (/end/.test(label)) {
            p.promotion = "none";
            i.discount = false;
          } else if (/loyalty/.test(label)) {
            p.promotion = "loyalty_stamp";
            i.discount = false;
          } else
            i.discount = true;
          break;
        case "catering_booking_offer":
          if (/accept|negotiate smaller/.test(label)) {
            const due = months[Math.min(3, months.indexOf(s.month) + 1)];
            const total = label === "accept" ? 2400 : 1200;
            ledger(s, "event", Math.round(total * 0.25), 0, "Catering deposit");
            s.commitments.push({ id: `booking_${i.days}`, kind: "catering_booking", title: "Catering delivery", dueMonth: due, dueWeek: 2, cashImpact: total, capacityImpactPct: label === "accept" ? 12 : 6, status: "open" });
          }
          break;
        case "group_booking_walkin":
          if (/accept/.test(label)) {
            const n = Math.min(20, m.stockServings - i.cateringReserved);
            if (n > 0) {
              consume(s, n, false, "Group booking ingredients");
              ledger(s, "revenue", n * b.ticket, n * b.ticket, "Group booking");
              boost(-0.1, 2);
            }
          }
          break;
        case "rival_promo":
          if (/match/.test(label))
            p.priceAdjustPct = Math.max(-10, p.priceAdjustPct - 5);
          else if (/differentiate/.test(label))
            popChange(s, 3 * impact);
          else
            popChange(s, -2 * impact);
          break;
        case "rival_copies_offering":
          popChange(s, (label === "respond" ? 2 : -2) * impact);
          break;
        case "price_complaint":
          if (/roll back/.test(label))
            p.priceAdjustPct = 0;
          else
            revChange(s, (/explain/.test(label) ? 0.1 : -0.1) * impact);
          break;
        case "cost_rise_notice":
          if (/raise/.test(label))
            p.priceAdjustPct = Math.min(15, p.priceAdjustPct + 5);
          else if (/shrink/.test(label)) {
            i.costFactor *= 0.97;
            revChange(s, -0.2 * impact);
          } else
            i.costFactor *= 1.03;
          break;
        case "review_blowup":
          if (/compensate|respond/.test(label))
            revChange(s, (/compensate/.test(label) ? 0.2 : 0.1) * impact);
          else
            popChange(s, -3 * impact);
          break;
        case "loyal_regulars_feedback":
          popChange(s, (/referral/.test(label) ? 4 : 1) * impact);
          break;
        case "holiday_party_rush":
          if (/take/.test(label))
            i.promoUntil = i.days + 7;
          else
            boost(0.05);
          break;
        case "january_cash_squeeze":
          if (/cut/.test(label))
            p.staffingHours = Math.max(1, p.staffingHours - 1);
          else if (/reserve/.test(label))
            p.cashReserve = 0;
          else
            m.supplierTrust = clamp(m.supplierTrust - 3);
          break;
        case "weekly_cost_check":
          if (/lean/.test(label))
            p.purchasing = "lean";
          else if (/standard/.test(label))
            p.purchasing = "standard";
          break;
        case "service_check":
          if (/add hours/.test(label))
            p.staffingHours = Math.min(5, p.staffingHours + 1);
          else if (/reduce hours/.test(label))
            p.staffingHours = Math.max(1, p.staffingHours - 1);
          break;
        case "hire_cost_regret":
          if (/end/.test(label)) {
            i.tempUntil = 0;
            for (const c2 of s.commitments)
              if (c2.kind === "hiring" && c2.status === "open")
                c2.status = "cancelled";
          } else if (/retrain/.test(label)) {
            i.fatigue = clamp(i.fatigue - 0.1, 0, 1);
          }
          break;
      }
    ledger(s, "event", 0, 0, `Decision: ${c.label}`);
    s.ledger[s.ledger.length - 1].sourceId = eventId;
    s.decisionHistory.push({ eventId, templateId: d.templateId, month: s.month, week: s.week, choiceId, choiceLabel: c.label, resultSummary: feedback(before, s, tradeoff(before, d.templateId, c.label, d.whyNow.startsWith("Opening situation."), choiceId)) });
    delete s.pendingDecision;
    s.phase = "running";
    return ok(s);
  }

  // dist/src/mission.js
  var missionNames = { cash_stability: "Protect cash", service_quality: "Improve service quality", controlled_growth: "Grow sustainably", reduce_waste: "Reduce ingredient waste", better_reviews: "Improve customer reviews" };
  var ratingTarget = (start, gain) => Math.round(Math.max(start, Math.min(start + gain, b.goalThresholds.reviewTargetCeiling)) * 10) / 10;
  function getMissionProgress(s) {
    const i = I(s), m = s.metrics, t = b.goalThresholds, finished = s.phase === "complete", started = i.days > 0, rows = [];
    const add = (id, label, actual, target, unit, direction, meaning, action, progress, irreversible = false) => {
      const met = actual === null ? null : direction === "at_least" ? actual >= target : actual <= target;
      const status2 = met === null ? "not_started" : finished ? met ? "achieved" : "missed" : !met && irreversible ? "unrecoverable" : !started ? "not_started" : met ? "on_target" : "at_risk";
      const fmt = (n) => unit === "$" ? "$" + n.toLocaleString("en-US") : unit === "%" ? `${n}%` : `${n}${unit ? " " + unit : ""}`;
      rows.push({ id, label, actual, target, unit, direction, met, progress: progress === null ? null : clamp(progress), status: status2, meaning, action, display: `${label}: ${actual === null ? "not measured yet" : fmt(actual)} (target ${direction === "at_least" ? "at least" : "at most"} ${fmt(target)})${finished ? met ? " \u2014 achieved." : " \u2014 missed." : "."}` });
    };
    const review2 = (gain) => {
      const target = ratingTarget(i.start.reviews, gain), delta = Math.round((m.reviews - i.start.reviews) * 10), need = Math.round((target - i.start.reviews) * 10);
      add("reviews", "Customer rating", m.reviews, target, "stars", "at_least", `Starting rating ${i.start.reviews.toFixed(1)} stars. Better service, reliable stock and fair prices support future demand.`, "Check stock availability, peak-day waits, training and price fairness.", need > 0 ? 100 * delta / need : m.reviews >= target ? 100 : 0);
    };
    switch (s.setup.goal) {
      case "cash_stability":
        add("cash_floor", "Lowest cash balance", i.minCash, t.reserve, "$", "at_least", "A cash buffer pays bills even when sales or deliveries disappoint.", "Keep discretionary purchases affordable and plan for rent and payroll.", i.crisis ? 0 : 100 * i.minCash / t.reserve, true);
        add("negative_months", "Months ending below zero", s.monthReviews.filter((r) => r.cashEnd < 0).length, 0, "months", "at_most", "A negative month-end balance signals a cash crisis and caps the overall score.", "Avoid further cash shortfalls; a past negative month cannot be undone this season.", i.crisis ? 0 : 100, true);
        break;
      case "service_quality":
        add("wait", "Season-average wait", started ? m.avgWaitMinutes : null, t.wait, "min", "at_most", "Long waits can cause lost orders and lower ratings. This is the model\u2019s average of daily waits, not a per-customer survey.", "Compare peak-day demand with capacity; ensure stock is available and consider temporary staffing.", started ? 100 * t.wait / Math.max(t.wait, m.avgWaitMinutes) : null, started && Math.round((i.waits + (112 - i.days) * b.baseWait) / 112) > t.wait);
        review2(t.reviewServiceGain);
        break;
      case "controlled_growth":
        add("popularity", "Popularity gain", m.popularity === i.start.popularity ? 0 : Number((m.popularity - i.start.popularity).toFixed(10)), t.growth, "points", "at_least", "Awareness supports demand, but growth without capacity can create queues.", "Use measured promotion and protect customer experience.", 100 * (m.popularity - i.start.popularity) / t.growth);
        add("load", "Average kitchen workload", started ? Number((100 * i.util / i.days).toFixed(10)) : null, 100 * t.utilisation, "%", "at_most", "Above 100% means the workload exceeds capacity on average. Busy days can be worse.", "Plan capacity and stock before attracting more orders.", started ? 100 * t.utilisation / Math.max(t.utilisation, i.util / i.days) : null);
        break;
      case "reduce_waste":
        add("waste", "Ingredient waste", started ? m.wastePct : null, t.waste, "%", "at_most", "Spoiled or discarded stock consumes margin; excessively low stock can also hurt service.", "Match purchasing to demand and remaining stock without causing shortages.", started ? 100 * t.waste / Math.max(t.waste, m.wastePct) : null);
        {
          const target = Math.round((i.start.reviews - t.reviewWasteTolerance) * 10) / 10;
          add("reviews", "Customer rating", m.reviews, target, "stars", "at_least", `Protect the starting ${i.start.reviews.toFixed(1)}-star reputation while cutting waste.`, "Do not reduce stock so far that customers cannot order.", 100 * (Math.round((m.reviews - target) * 10) + 1));
        }
        break;
      case "better_reviews":
        review2(t.reviewGain);
        break;
    }
    const metCount = rows.filter((r) => r.met === true).length, achieved = finished && metCount === rows.length;
    const score = achieved ? 100 : clamp(s.setup.goal === "cash_stability" ? rows[0].progress ?? 0 : rows.reduce((a, r) => a + (r.progress ?? 0), 0) / rows.length);
    const status = finished ? achieved ? "achieved" : metCount > 0 ? "partly_achieved" : "not_achieved" : rows.some((r) => r.status === "unrecoverable") ? "unrecoverable" : !started ? "not_started" : metCount === rows.length ? "on_target" : "at_risk";
    const adjustedTarget = (s.setup.goal === "service_quality" || s.setup.goal === "better_reviews") && ratingTarget(i.start.reviews, s.setup.goal === "service_quality" ? t.reviewServiceGain : t.reviewGain) < i.start.reviews + (s.setup.goal === "service_quality" ? t.reviewServiceGain : t.reviewGain) - 1e-8;
    const summary = finished ? achieved ? "All mission targets achieved." : `${metCount} of ${rows.length} mission targets achieved. ${rows.filter((r) => !r.met).map((r) => r.label).join(" and ")} ${rows.filter((r) => !r.met).length === 1 ? "was" : "were"} outside the target.` : status === "not_started" ? "These are your targets for the season." : status === "unrecoverable" ? "At least one season target cannot be recovered; keep managing the business and improve remaining targets." : status === "on_target" ? "Currently on target. Keep monitoring as demand changes." : "At least one target is currently at risk. You can still improve before the season ends.";
    return { id: s.setup.goal, title: missionNames[s.setup.goal], status, achieved, metCount, totalCriteria: rows.length, criteria: rows, score, summary, daysCompleted: i.days, totalDays: 112, targetNote: adjustedTarget ? `Your restaurant starts with a strong rating, so the improvement target is adjusted to ${ratingTarget(i.start.reviews, s.setup.goal === "service_quality" ? t.reviewServiceGain : t.reviewGain).toFixed(1)} stars rather than demanding a near-perfect rating.` : void 0 };
  }

  // dist/src/scoring.js
  function getScore(s) {
    const i = I(s), m = s.metrics, w = catalog.scoringWeights, revenue = s.ledger.filter((e) => e.kind === "revenue").reduce((a, e) => a + e.profitDelta, 0);
    const sales = s.phase === "complete" ? s.monthReviews.reduce((a, r) => a + r.revenue, 0) : revenue;
    const reviews = clamp(100 * (m.reviews - b.scoreReviewMin) / (b.scoreReviewMax - b.scoreReviewMin)), profit = clamp(100 * m.profitSeason / Math.max(1, sales) / b.scoreProfitMargin), popularity = clamp(100 * (m.popularity - i.start.popularity + b.scorePopularityOffset) / b.scorePopularityRange), goal = getMissionProgress(s).score;
    return { total: Math.min(i.crisis ? b.crisisScoreCap : 100, reviews * w.reviews + profit * w.profit + popularity * w.popularity + goal * w.goal), reviews, profit, popularity, goal, weights: copy(w), cappedByCashCrisis: i.crisis };
  }
  function businessHeadline(s) {
    return I(s).crisis ? "Cash crisis during the season" : s.metrics.profitSeason > 0 ? "Profitable season" : s.metrics.profitSeason === 0 ? "Break-even season" : "Loss-making season";
  }
  function getSeasonResult(s) {
    if (s.phase !== "complete")
      return wrong();
    const mission = getMissionProgress(s), i = I(s), m = s.metrics, achieved = mission.achieved;
    return ok({ campaignId: s.campaignId, runNumber: s.runNumber, seed: s.seed, setup: copy(s.setup), final: copy(m), monthlyProfit: s.monthReviews.map((r) => ({ month: r.month, profit: r.profit, cashEnd: r.cashEnd })), score: getScore(s), goalOutcome: { achieved, headline: `${businessHeadline(s)} \u2014 mission ${achieved ? "achieved" : mission.status === "partly_achieved" ? "partly achieved" : "incomplete"}`, details: [mission.title, mission.summary, ...mission.criteria.map((r) => r.display), ...mission.targetNote ? [mission.targetNote] : []] }, highlights: [`${businessHeadline(s)}. Season profit ${m.profitSeason < 0 ? "-" : ""}$${Math.abs(m.profitSeason).toLocaleString("en-US")}; closing cash $${m.cash.toLocaleString("en-US")}.`, ...achieved ? [text.highlights.goalAchieved] : [], ...i.crisis ? [text.highlights.cashCrisis] : [], ...s.commitments.some((c) => c.kind === "catering_booking" && c.status === "met") ? [text.highlights.cateringMet] : [], ...s.commitments.some((c) => c.kind === "catering_booking" && c.status === "failed") ? [text.highlights.cateringFailed] : [], ...mission.criteria.filter((r) => !r.met).map((r) => r.action), text.highlights.retry] });
  }

  // dist/src/schema.js
  function matches(value, s) {
    if (s.const !== void 0 && s.const !== value)
      return false;
    if (s.enum && !s.enum.includes(value))
      return false;
    if (s.type === "object") {
      if (!value || typeof value !== "object" || Array.isArray(value))
        return false;
      const o = value;
      if (s.required?.some((k) => !Object.prototype.hasOwnProperty.call(o, k)))
        return false;
      for (const [k, v] of Object.entries(o)) {
        const p = s.properties?.[k];
        if (!p && s.additionalProperties === false)
          return false;
        if (p && !matches(v, p))
          return false;
      }
    } else if (s.type === "array") {
      if (!Array.isArray(value) || value.length < (s.minItems ?? 0) || value.length > (s.maxItems ?? Infinity))
        return false;
      if (s.items && !value.every((v) => matches(v, s.items)))
        return false;
    } else if (s.type === "integer" || s.type === "number") {
      if (typeof value !== "number" || !Number.isFinite(value) || s.type === "integer" && !Number.isInteger(value) || value < (s.minimum ?? -Infinity) || value > (s.maximum ?? Infinity))
        return false;
    } else if (s.type === "string") {
      if (typeof value !== "string")
        return false;
      if (s.format === "date-time" && !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/i.test(value))
        return false;
    } else if (s.type === "boolean" && typeof value !== "boolean")
      return false;
    return true;
  }

  // dist/src/schemas-data.js
  var SaveFileSchema = { "$schema": "https://json-schema.org/draft/2020-12/schema", "title": "SaveFile", "type": "object", "properties": { "format": { "const": "rushhour-save" }, "contractVersion": { "const": "1.0.0" }, "engineVersion": { "enum": ["1.0.0", "1.0.1", "1.0.2"] }, "savedAtIso": { "type": "string", "format": "date-time" }, "campaign": { "type": "object", "properties": { "contractVersion": { "const": "1.0.0" }, "campaignId": { "type": "string" }, "runNumber": { "type": "integer", "minimum": 1 }, "setup": { "type": "object", "properties": { "contractVersion": { "const": "1.0.0" }, "situationId": { "type": "string" }, "challenge": { "enum": ["supply_inventory", "promotion_demand", "staffing_capacity", "pricing_profit", "experience_reputation"] }, "cuisineLabel": { "type": "string" }, "goal": { "enum": ["cash_stability", "service_quality", "controlled_growth", "reduce_waste", "better_reviews"] }, "constraint": { "enum": ["cash", "kitchen_capacity", "staff", "supplier_reliability", "customer_awareness"] }, "volatility": { "enum": ["steady", "variable", "unpredictable"] }, "skin": { "enum": ["food_truck", "small_restaurant", "large_restaurant"] }, "seed": { "type": "integer", "minimum": 0, "maximum": 4294967295 } }, "required": ["contractVersion", "situationId", "challenge", "cuisineLabel", "goal", "constraint", "volatility", "skin"], "additionalProperties": false }, "seed": { "type": "integer", "minimum": 0, "maximum": 4294967295 }, "rngCursor": { "type": "integer", "minimum": 0 }, "month": { "enum": ["oct", "nov", "dec", "jan"] }, "week": { "type": "integer", "minimum": 1, "maximum": 4 }, "day": { "type": "integer", "minimum": 1, "maximum": 7 }, "phase": { "enum": ["forecast", "planning", "running", "awaiting_choice", "month_review", "complete"] }, "metrics": { "type": "object", "properties": { "cash": { "type": "integer" }, "popularity": { "type": "number", "minimum": 0, "maximum": 100 }, "reviews": { "type": "number", "minimum": 1, "maximum": 5 }, "profitMonth": { "type": "integer" }, "profitSeason": { "type": "integer" }, "stockServings": { "type": "integer", "minimum": 0 }, "staffMorale": { "type": "number", "minimum": 0, "maximum": 100 }, "supplierTrust": { "type": "number", "minimum": 0, "maximum": 100 }, "avgWaitMinutes": { "type": "number", "minimum": 0 }, "wastePct": { "type": "number", "minimum": 0, "maximum": 100 } }, "required": ["cash", "popularity", "reviews", "profitMonth", "profitSeason", "stockServings", "staffMorale", "supplierTrust", "avgWaitMinutes", "wastePct"], "additionalProperties": false }, "plan": { "type": "object", "properties": { "purchasing": { "enum": ["lean", "standard", "stock_up"] }, "backupSupplier": { "type": "boolean" }, "staffingHours": { "type": "integer", "minimum": 1, "maximum": 5 }, "training": { "type": "boolean" }, "priceAdjustPct": { "type": "integer", "minimum": -10, "maximum": 15 }, "promotion": { "enum": ["none", "weekday_deal", "loyalty_stamp", "local_ads"] }, "promotionBudget": { "type": "integer", "minimum": 0, "maximum": 2e3 }, "cashReserve": { "type": "integer", "minimum": 0 } }, "required": ["purchasing", "backupSupplier", "staffingHours", "training", "priceAdjustPct", "promotion", "promotionBudget", "cashReserve"], "additionalProperties": false }, "commitments": { "type": "array", "items": { "type": "object", "properties": { "id": { "type": "string" }, "kind": { "enum": ["supplier_contract", "catering_booking", "hiring", "loan", "promotion"] }, "title": { "type": "string" }, "dueMonth": { "enum": ["oct", "nov", "dec", "jan"] }, "dueWeek": { "type": "integer", "minimum": 1, "maximum": 4 }, "cashImpact": { "type": "integer" }, "capacityImpactPct": { "type": "number", "minimum": 0, "maximum": 100 }, "status": { "enum": ["open", "met", "failed", "cancelled"] } }, "required": ["id", "kind", "title", "dueMonth", "dueWeek", "cashImpact", "capacityImpactPct", "status"], "additionalProperties": false } }, "ledger": { "type": "array", "items": { "type": "object", "properties": { "id": { "type": "string" }, "month": { "enum": ["oct", "nov", "dec", "jan"] }, "week": { "type": "integer", "minimum": 1, "maximum": 4 }, "day": { "type": "integer", "minimum": 1, "maximum": 7 }, "kind": { "enum": ["revenue", "ingredients_bought", "ingredients_used", "wages", "rent", "other", "promotion", "waste", "event", "reserve"] }, "cashDelta": { "type": "integer" }, "profitDelta": { "type": "integer" }, "cause": { "type": "string" }, "sourceId": { "type": "string" } }, "required": ["id", "month", "week", "day", "kind", "cashDelta", "profitDelta", "cause"], "additionalProperties": false } }, "decisionHistory": { "type": "array", "items": { "type": "object", "properties": { "eventId": { "type": "string" }, "templateId": { "type": "string" }, "month": { "enum": ["oct", "nov", "dec", "jan"] }, "week": { "type": "integer", "minimum": 1, "maximum": 4 }, "choiceId": { "type": "string" }, "choiceLabel": { "type": "string" }, "resultSummary": { "type": "string" } }, "required": ["eventId", "templateId", "month", "week", "choiceId", "choiceLabel", "resultSummary"], "additionalProperties": false } }, "pendingDecision": { "type": "object", "properties": { "eventId": { "type": "string" }, "templateId": { "type": "string" }, "title": { "type": "string" }, "body": { "type": "string" }, "urgency": { "enum": ["info", "important", "urgent"] }, "whyNow": { "type": "string" }, "choices": { "type": "array", "items": { "type": "object", "properties": { "id": { "type": "string" }, "label": { "type": "string" }, "detail": { "type": "string" }, "hints": { "type": "array", "items": { "type": "string" } }, "enabled": { "type": "boolean" }, "disabledReason": { "type": "string" } }, "required": ["id", "label", "detail", "hints", "enabled"], "additionalProperties": false }, "minItems": 1 } }, "required": ["eventId", "templateId", "title", "body", "urgency", "whyNow", "choices"], "additionalProperties": false }, "availableAdjustments": { "type": "array", "items": { "type": "object", "properties": { "id": { "type": "string" }, "label": { "type": "string" }, "effectSummary": { "type": "string" } }, "required": ["id", "label", "effectSummary"], "additionalProperties": false } }, "monthReviews": { "type": "array", "items": { "type": "object", "properties": { "month": { "enum": ["oct", "nov", "dec", "jan"] }, "revenue": { "type": "integer" }, "profit": { "type": "integer" }, "cashStart": { "type": "integer" }, "cashEnd": { "type": "integer" }, "popularityStart": { "type": "number", "minimum": 0, "maximum": 100 }, "popularityEnd": { "type": "number", "minimum": 0, "maximum": 100 }, "reviewsStart": { "type": "number", "minimum": 1, "maximum": 5 }, "reviewsEnd": { "type": "number", "minimum": 1, "maximum": 5 }, "explanations": { "type": "array", "items": { "type": "object", "properties": { "id": { "type": "string" }, "metric": { "enum": ["cash", "profit", "reviews", "popularity", "waste", "wait"] }, "summary": { "type": "string" }, "causes": { "type": "array", "items": { "type": "object", "properties": { "label": { "type": "string" }, "amount": { "type": "number" }, "ledgerIds": { "type": "array", "items": { "type": "string" } } }, "required": ["label", "ledgerIds"], "additionalProperties": false } } }, "required": ["id", "metric", "summary", "causes"], "additionalProperties": false } }, "carriedForward": { "type": "array", "items": { "type": "object", "properties": { "id": { "type": "string" }, "kind": { "enum": ["supplier_contract", "catering_booking", "hiring", "loan", "promotion"] }, "title": { "type": "string" }, "dueMonth": { "enum": ["oct", "nov", "dec", "jan"] }, "dueWeek": { "type": "integer", "minimum": 1, "maximum": 4 }, "cashImpact": { "type": "integer" }, "capacityImpactPct": { "type": "number", "minimum": 0, "maximum": 100 }, "status": { "enum": ["open", "met", "failed", "cancelled"] } }, "required": ["id", "kind", "title", "dueMonth", "dueWeek", "cashImpact", "capacityImpactPct", "status"], "additionalProperties": false } }, "nextMonthRisks": { "type": "array", "items": { "type": "string" } } }, "required": ["month", "revenue", "profit", "cashStart", "cashEnd", "popularityStart", "popularityEnd", "reviewsStart", "reviewsEnd", "explanations", "carriedForward", "nextMonthRisks"], "additionalProperties": false }, "maxItems": 4 }, "internal": { "type": "object" } }, "required": ["contractVersion", "campaignId", "runNumber", "setup", "seed", "rngCursor", "month", "week", "day", "phase", "metrics", "commitments", "ledger", "decisionHistory", "availableAdjustments", "monthReviews", "internal"], "additionalProperties": false }, "history": { "type": "array", "items": { "type": "object", "properties": { "runId": { "type": "string" }, "savedAtIso": { "type": "string" }, "result": { "type": "object", "properties": { "campaignId": { "type": "string" }, "runNumber": { "type": "integer", "minimum": 1 }, "seed": { "type": "integer", "minimum": 0, "maximum": 4294967295 }, "setup": { "type": "object", "properties": { "contractVersion": { "const": "1.0.0" }, "situationId": { "type": "string" }, "challenge": { "enum": ["supply_inventory", "promotion_demand", "staffing_capacity", "pricing_profit", "experience_reputation"] }, "cuisineLabel": { "type": "string" }, "goal": { "enum": ["cash_stability", "service_quality", "controlled_growth", "reduce_waste", "better_reviews"] }, "constraint": { "enum": ["cash", "kitchen_capacity", "staff", "supplier_reliability", "customer_awareness"] }, "volatility": { "enum": ["steady", "variable", "unpredictable"] }, "skin": { "enum": ["food_truck", "small_restaurant", "large_restaurant"] }, "seed": { "type": "integer", "minimum": 0, "maximum": 4294967295 } }, "required": ["contractVersion", "situationId", "challenge", "cuisineLabel", "goal", "constraint", "volatility", "skin"], "additionalProperties": false }, "final": { "type": "object", "properties": { "cash": { "type": "integer" }, "popularity": { "type": "number", "minimum": 0, "maximum": 100 }, "reviews": { "type": "number", "minimum": 1, "maximum": 5 }, "profitMonth": { "type": "integer" }, "profitSeason": { "type": "integer" }, "stockServings": { "type": "integer", "minimum": 0 }, "staffMorale": { "type": "number", "minimum": 0, "maximum": 100 }, "supplierTrust": { "type": "number", "minimum": 0, "maximum": 100 }, "avgWaitMinutes": { "type": "number", "minimum": 0 }, "wastePct": { "type": "number", "minimum": 0, "maximum": 100 } }, "required": ["cash", "popularity", "reviews", "profitMonth", "profitSeason", "stockServings", "staffMorale", "supplierTrust", "avgWaitMinutes", "wastePct"], "additionalProperties": false }, "monthlyProfit": { "type": "array", "items": { "type": "object", "properties": { "month": { "enum": ["oct", "nov", "dec", "jan"] }, "profit": { "type": "integer" }, "cashEnd": { "type": "integer" } }, "required": ["month", "profit", "cashEnd"], "additionalProperties": false }, "minItems": 4, "maxItems": 4 }, "score": { "type": "object", "properties": { "total": { "type": "number", "minimum": 0, "maximum": 100 }, "reviews": { "type": "number", "minimum": 0, "maximum": 100 }, "profit": { "type": "number", "minimum": 0, "maximum": 100 }, "popularity": { "type": "number", "minimum": 0, "maximum": 100 }, "goal": { "type": "number", "minimum": 0, "maximum": 100 }, "weights": { "type": "object", "properties": { "reviews": { "type": "number", "minimum": 0, "maximum": 1 }, "profit": { "type": "number", "minimum": 0, "maximum": 1 }, "popularity": { "type": "number", "minimum": 0, "maximum": 1 }, "goal": { "type": "number", "minimum": 0, "maximum": 1 } }, "required": ["reviews", "profit", "popularity", "goal"], "additionalProperties": false }, "cappedByCashCrisis": { "type": "boolean" } }, "required": ["total", "reviews", "profit", "popularity", "goal", "weights", "cappedByCashCrisis"], "additionalProperties": false }, "goalOutcome": { "type": "object", "properties": { "achieved": { "type": "boolean" }, "headline": { "type": "string" }, "details": { "type": "array", "items": { "type": "string" } } }, "required": ["achieved", "headline", "details"], "additionalProperties": false }, "highlights": { "type": "array", "items": { "type": "string" } } }, "required": ["campaignId", "runNumber", "seed", "setup", "final", "monthlyProfit", "score", "goalOutcome", "highlights"], "additionalProperties": false } }, "required": ["runId", "result"], "additionalProperties": false } } }, "required": ["format", "contractVersion", "engineVersion", "savedAtIso", "campaign", "history"], "additionalProperties": false };

  // dist/src/validate.js
  function validState(s) {
    if (!s || s.contractVersion !== "1.0.0" || !months.includes(s.month) || ![1, 2, 3, 4].includes(s.week) || ![1, 2, 3, 4, 5, 6, 7].includes(s.day) || !["forecast", "planning", "running", "awaiting_choice", "month_review", "complete"].includes(s.phase) || !Number.isInteger(s.seed) || s.seed < 0 || s.seed > 4294967295 || !Number.isInteger(s.runNumber) || s.runNumber < 1 || !Number.isInteger(s.rngCursor) || s.rngCursor < 0 || !s.metrics || !["cash", "popularity", "reviews", "profitMonth", "profitSeason", "stockServings", "staffMorale", "supplierTrust", "avgWaitMinutes", "wastePct"].every((k) => Number.isFinite(s.metrics[k])) || ["popularity", "staffMorale", "supplierTrust", "wastePct"].some((k) => s.metrics[k] < 0 || s.metrics[k] > 100) || !Number.isInteger(s.metrics.cash) || !Number.isInteger(s.metrics.profitSeason) || !Number.isInteger(s.metrics.profitMonth) || s.metrics.stockServings < 0 || !Number.isInteger(s.metrics.stockServings) || s.metrics.reviews < 1 || s.metrics.reviews > 5 || !Array.isArray(s.commitments) || !Array.isArray(s.ledger) || !Array.isArray(s.monthReviews) || !Array.isArray(s.decisionHistory) || !Array.isArray(s.availableAdjustments) || !s.internal)
      return false;
    const i = I(s);
    if (!Number.isInteger(i.days) || i.days < 0 || i.days > 112 || !Number.isInteger(i.inventoryValue) || i.inventoryValue < 0 || i.initialStock + i.bought - i.used - i.waste !== s.metrics.stockServings || !i.streams || Object.values(i.streams).reduce((a, b2) => a + b2, 0) !== s.rngCursor || !Array.isArray(i.weeklyReviews) || !Array.isArray(i.arrivalHistory) || i.arrivalHistory.length !== i.days || !Array.isArray(i.demandHistory) || i.demandHistory.length !== i.days)
      return false;
    const canonical = create(s.setup);
    if (!canonical.ok)
      return false;
    const defaults = I(canonical.value);
    for (const [key, expected] of Object.entries(defaults)) {
      const actual = i[key];
      if (typeof expected !== typeof actual || typeof expected === "number" && !Number.isFinite(actual) || Array.isArray(expected) && !Array.isArray(actual) || expected && typeof expected === "object" && (!actual || typeof actual !== "object"))
        return false;
    }
    if (!Object.values(i.streams).every((x) => Number.isInteger(x) && x >= 0) || i.queue < 0 || i.queue > 40 || i.fatigue < 0 || i.fatigue > 1 || i.costFactor <= 0 || i.capacityFactor <= 0 || i.cateringReserved < 0 || i.cateringReserved > s.metrics.stockServings || i.arrivalHistory.some((x) => !Number.isInteger(x) || x < 0) || i.demandHistory.some((x) => !Number.isFinite(x) || x < 0))
      return false;
    if (i.serviceLog !== void 0 && (!Array.isArray(i.serviceLog) || i.serviceLog.some((r, k) => !Array.isArray(r) || r.length !== 8 || r.some((v) => !Number.isInteger(v) || v < 0) || r[0] < 1 || r[0] > i.days || k > 0 && r[0] !== i.serviceLog[k - 1][0] + 1 || r[1] !== i.arrivalHistory[r[0] - 1] || r[2] > r[5] || r[2] + r[3] > r[6] || r[5] < 1 || r[7] > 1) || i.serviceLog.length > 0 && i.serviceLog.at(-1)[0] !== i.days))
      return false;
    if (i.planLog !== void 0 && (!Array.isArray(i.planLog) || i.planLog.length > 4 || i.planLog.some((r, k) => !r || !months.includes(r.month) || months.indexOf(r.month) > months.indexOf(s.month) || k > 0 && months.indexOf(r.month) <= months.indexOf(i.planLog[k - 1].month) || !r.plan || ![1, 2, 3, 4, 5].includes(r.plan.staffingHours))))
      return false;
    const monthIndex = months.indexOf(s.month), processed = monthIndex * 28 + (s.week - 1) * 7 + s.day - 1;
    if (i.days !== processed + (s.phase === "month_review" || s.phase === "complete" ? 1 : 0) || s.monthReviews.length !== monthIndex + (s.phase === "month_review" || s.phase === "complete" ? 1 : 0))
      return false;
    if (s.pendingDecision && !s.pendingDecision.choices.some((c) => c.enabled))
      return false;
    if (new Set(s.commitments.map((c) => c.id)).size !== s.commitments.length || new Set(s.decisionHistory.map((c) => c.eventId)).size !== s.decisionHistory.length)
      return false;
    if (s.phase === "awaiting_choice" !== !!s.pendingDecision || s.phase === "complete" && (i.days !== 112 || s.monthReviews.length !== 4) || ["running", "awaiting_choice", "month_review", "complete"].includes(s.phase) && !s.plan)
      return false;
    if ((i.initialStock ? 3500 : 0) + s.ledger.filter((e) => e.kind === "ingredients_bought").reduce((a, e) => a - e.cashDelta, 0) + s.ledger.filter((e) => e.kind === "ingredients_used" || e.kind === "waste").reduce((a, e) => a + e.profitDelta, 0) !== i.inventoryValue)
      return false;
    if (s.ledger.filter((e) => e.month === s.month).reduce((a, e) => a + e.profitDelta, 0) !== s.metrics.profitMonth)
      return false;
    const initial = create(s.setup);
    if (!initial.ok || initial.value.seed !== s.seed || initial.value.metrics.cash !== i.start.cash || initial.value.metrics.stockServings !== i.initialStock)
      return false;
    return s.ledger.every((e, k) => e.id === `l${k + 1}` && Number.isInteger(e.cashDelta) && Number.isInteger(e.profitDelta) && months.includes(e.month) && typeof e.cause === "string");
  }

  // dist/src/save.js
  function serialize(s, history, savedAtIso) {
    return JSON.stringify({ format: "rushhour-save", contractVersion: "1.0.0", engineVersion: "1.0.2", savedAtIso, campaign: s, history });
  }
  function deserialize(json) {
    try {
      const x = JSON.parse(json);
      if (typeof x.contractVersion !== "string" || typeof x.engineVersion !== "string")
        return err("CORRUPT_SAVE", "Missing version");
      if (x.contractVersion.split(".")[0] !== "1" || x.engineVersion.split(".")[0] !== "1")
        return err("UNSUPPORTED_VERSION", "Unsupported contract");
      const s = x.campaign;
      if (!matches(x, SaveFileSchema) || x.format !== "rushhour-save" || typeof x.savedAtIso !== "string" || !validState(s) || !Array.isArray(x.history) || !create(s.setup).ok || !Array.isArray(s.ledger) || I(s).start.cash + s.ledger.reduce((a, e) => a + e.cashDelta, 0) !== s.metrics.cash || s.ledger.reduce((a, e) => a + e.profitDelta, 0) !== s.metrics.profitSeason)
        return err("CORRUPT_SAVE", "Invalid save");
      return ok({ state: s, history: x.history });
    } catch {
      return err("CORRUPT_SAVE", "Invalid JSON or state");
    }
  }

  // dist/src/restart.js
  function restart(s, mode) {
    if (!["retry_season", "new_version"].includes(mode))
      return err("INVALID_SETUP", "Invalid restart mode");
    const setup = copy(s.setup);
    if (mode === "new_version")
      setup.seed = hash(`${s.seed}:${s.runNumber + 1}`);
    const r = create(setup);
    if (r.ok)
      r.value.runNumber = s.runNumber + 1;
    return r;
  }

  // dist/src/replay.js
  function replayDecision(completed, checkpoint, alternativeId, days = 7) {
    if (completed.phase !== "complete" || checkpoint.phase !== "awaiting_choice" || !checkpoint.pendingDecision)
      return wrong();
    const c = checkpoint.pendingDecision, record = completed.decisionHistory.find((d) => d.eventId === c.eventId);
    if (!record || completed.campaignId !== checkpoint.campaignId || completed.seed !== checkpoint.seed || completed.runNumber !== checkpoint.runNumber || JSON.stringify(completed.setup) !== JSON.stringify(checkpoint.setup) || !validState(checkpoint) || record.templateId !== c.templateId)
      return err("INVALID_SETUP", "Use a saved pre-choice checkpoint from this completed run.");
    if (!Number.isInteger(days) || days < 1 || days > 7)
      return err("INVALID_PLAN", "Compare between one and seven operating days.");
    if (alternativeId === record.choiceId || !c.choices.some((x) => x.id === alternativeId && x.enabled))
      return err("UNKNOWN_CHOICE", "Choose a different option that was enabled at the checkpoint.");
    const horizon = Math.min(days, 28 - I(checkpoint).days % 28, 112 - I(checkpoint).days);
    function branch(choiceId) {
      let r = engine.resolveChoice(checkpoint, c.eventId, choiceId);
      if (!r.ok)
        return r;
      let s = r.value;
      let n = 0;
      const observations = [];
      const followups = [];
      while (n < horizon && s.phase !== "month_review" && s.phase !== "complete") {
        if (s.phase === "awaiting_choice") {
          const d = s.pendingDecision;
          const chosen = d.choices.find((x) => x.enabled && x.id === "hold") ?? d.choices.find((x) => x.enabled);
          if (!chosen)
            return err("UNKNOWN_CHOICE", "No enabled follow-up option");
          const next2 = engine.resolveChoice(s, d.eventId, chosen.id);
          if (!next2.ok)
            return next2;
          s = next2.value;
          followups.push(`${d.title}: ${chosen.label}`);
          continue;
        }
        const next = engine.advance(s, { until: "next_day" });
        if (!next.ok)
          return next;
        s = next.value.state;
        n += next.value.snapshots.length;
        observations.push(...next.value.snapshots);
      }
      return ok({ choiceId, label: c.choices.find((x) => x.id === choiceId).label, daysSimulated: n, cashChange: s.metrics.cash - checkpoint.metrics.cash, profitChange: s.metrics.profitSeason - checkpoint.metrics.profitSeason, reviews: s.metrics.reviews, averageDailyWait: n ? observations.reduce((a, x) => a + x.waitMinutes, 0) / n : null, walkaways: observations.reduce((a, x) => a + x.departures.filter((d) => d.reaction === "left_waiting").reduce((y, d) => y + d.count, 0), 0), stock: s.metrics.stockServings, mission: getMissionProgress(s), followups });
    }
    const recorded = branch(record.choiceId);
    if (!recorded.ok)
      return recorded;
    const alternative = branch(alternativeId);
    if (!alternative.ok)
      return alternative;
    return ok({ eventTitle: c.title, recordedOption: recorded.value, alternative: alternative.value, horizonDays: horizon, assumptions: "Both branches start from the supplied pre-choice checkpoint and its random-stream state. Subsequent decisions use Hold (or first enabled option); no extra adjustments or new monthly plan. Ends after at most seven days or at month-end. This is a controlled simulated comparison, not the actual historical outcome or a guaranteed real-world result." });
  }

  // dist/src/assessment.js
  var money = (n) => `${n < 0 ? "-" : ""}$${Math.abs(n).toLocaleString("en-US")}`;
  var round = (n, d = 1) => Number(n.toFixed(d));
  var sum = (a) => a.reduce((x, y) => x + y, 0);
  function getBusinessHealth(s) {
    const i = I(s), m = s.metrics, days = i.days, entries = s.ledger, rev = sum(entries.filter((e) => e.kind === "revenue").map((e) => e.profitDelta)), profit = m.profitSeason, margin = rev > 0 ? round(profit / rev * 100) : null;
    const coverage = i.serviceLog?.length ?? 0, full = coverage === days && days > 0, log = i.serviceLog ?? [], walked = sum(log.map((r) => r[3])), served = sum(log.map((r) => r[2])), stockouts = sum(log.map((r) => r[7])), overloaded = log.filter((r) => r[6] > r[5]).length;
    const mission = getMissionProgress(s), score = getScore(s), weights = score.weights;
    const scoreParts = ["reviews", "profit", "popularity", "goal"].map((key) => ({ id: key, label: { reviews: "Customer reviews", profit: "Profit margin", popularity: "Popularity growth", goal: "Mission performance" }[key], componentScore: score[key], weightPct: weights[key] * 100, points: score[key] * weights[key], maximumPoints: weights[key] * 100 }));
    const uncapped = sum(scoreParts.map((r) => r.points));
    const strengths = [], risks = [];
    if (days > 0) {
      if (profit > 0)
        strengths.push(`Earned ${money(profit)} in recognized profit.`);
      else if (profit < 0)
        risks.push(`Recorded a ${money(-profit)} season-to-date loss. Review the cost of stock, wages, and sales revenue.`);
      if (m.cash > i.start.cash)
        strengths.push(`Cash increased from ${money(i.start.cash)} to ${money(m.cash)}.`);
      if (m.reviews > i.start.reviews)
        strengths.push(`Customer rating improved by ${round(m.reviews - i.start.reviews)} stars.`);
      if (m.avgWaitMinutes > b.goalThresholds.wait)
        risks.push(`Average wait is ${m.avgWaitMinutes} minutes. Long waits can discourage customers and reduce future demand.`);
      if (m.reviews < i.start.reviews)
        risks.push(`Rating fell from ${i.start.reviews.toFixed(1)} to ${m.reviews.toFixed(1)}. Check service, stock and prices before investing in growth.`);
      if (m.wastePct > b.goalThresholds.waste)
        risks.push(`Waste reached ${m.wastePct}%. Excess purchases can reduce profit and tie up cash.`);
      if (i.crisis)
        risks.push("A month ended below zero cash; the original season score cap applies.");
      else if (i.minCash < b.goalThresholds.reserve)
        risks.push(`Cash fell as low as ${money(i.minCash)}; there was little protection for bills.`);
      if (m.staffMorale < 50)
        risks.push(`Staff morale is ${round(m.staffMorale)}/100. Overload and fatigue can constrain future service.`);
      if (i.util / days > b.goalThresholds.utilisation)
        risks.push(`Average workload is ${round(100 * i.util / days)}% of capacity. More customers do not automatically mean more completed orders.`);
    }
    const weeklyEvidence = entries.filter((e) => e.cause.startsWith("Weekly service:")).map((e) => ({ month: e.month, week: e.week, description: e.cause, ledgerId: e.id }));
    const costBreakdown = ["wages", "ingredients_used", "waste", "rent", "promotion", "other", "event"].map((kind) => {
      const relevant = entries.filter((e) => e.kind === kind && e.profitDelta < 0);
      return { kind, label: { wages: "Staff wages", ingredients_used: "Ingredients used", waste: "Discarded ingredients", rent: "Rent", promotion: "Promotion", other: "Other expenses", event: "Event expenses" }[kind], amount: -sum(relevant.map((e) => e.profitDelta)), ledgerIds: relevant.map((e) => e.id) };
    }).filter((r) => r.amount > 0).sort((a, z) => z.amount - a.amount);
    const operatingEvidence = months.map((month, index) => {
      const r = log.filter((x) => Math.floor((x[0] - 1) / 28) === index), review2 = s.monthReviews.find((x) => x.month === month);
      return { month, daysRecorded: r.length, averageWait: r.length ? round(sum(r.map((x) => x[4])) / r.length) : null, overloadedDays: r.length ? r.filter((x) => x[6] > x[5]).length : null, stockoutDays: r.length ? sum(r.map((x) => x[7])) : null, walkaways: r.length ? sum(r.map((x) => x[3])) : null, regularOrdersServed: r.length ? sum(r.map((x) => x[2])) : null, profit: review2?.profit ?? (s.month === month ? m.profitMonth : null), cashEnd: review2?.cashEnd ?? null, startingPlan: copy(i.planLog?.find((x) => x.month === month)?.plan ?? null) };
    }).filter((r) => r.daysRecorded || r.profit !== null);
    const advice = mission.criteria.filter((r) => r.met === false || r.met === null).map((r) => ({ reason: r.label, action: r.action }));
    if (days && profit < 0)
      advice.push({ reason: "Profitability", action: "Compare price, completed sales and actual wages before increasing expenses." });
    if (days && m.avgWaitMinutes > b.goalThresholds.wait && !advice.some((x) => x.reason === "Season-average wait"))
      advice.push({ reason: "Customer experience", action: "Check peak-day workload and stock coverage; more capacity costs wages, so target the busiest months." });
    if (!advice.length)
      advice.push({ reason: "Maintain performance", action: "Keep monitoring demand, cash and service; compare another plan to explore the trade-offs." });
    return { daysCompleted: days, financial: { status: days === 0 ? "not_started" : i.crisis ? "cash_crisis" : profit > 0 ? "profitable" : profit === 0 ? "break_even" : "loss_making", startingCash: i.start.cash, cash: m.cash, cashChange: m.cash - i.start.cash, lowestCash: i.minCash, profit, revenue: rev, marginPct: margin, profitableMonths: s.monthReviews.filter((r) => r.profit > 0).length, completedMonths: s.monthReviews.length, inventoryCarryingValue: i.inventoryValue, costBreakdown, cashVsProfit: "Stock purchases use cash now but become expenses when consumed or discarded. Deposits may arrive before revenue is recognized." }, operations: { averageWorkloadPct: days ? round(i.util / days * 100) : null, wastePct: days ? m.wastePct : null, staffMorale: m.staffMorale, supplierTrust: m.supplierTrust, stock: m.stockServings }, customer: { startingReviews: i.start.reviews, reviews: m.reviews, reviewChange: round(m.reviews - i.start.reviews), averageWait: days ? m.avgWaitMinutes : null, regularOrdersServed: full ? served : null, walkaways: full ? walked : null, stockoutDays: full ? stockouts : null, overloadedDays: full ? overloaded : null, daysRecorded: coverage, coverageNote: full ? "Complete daily service log. Counts exclude separate group and catering orders." : "Daily service counts unavailable for all elapsed days, for example in a legacy save. Partial monthly logs are labelled." }, growth: { startingPopularity: i.start.popularity, popularity: m.popularity, change: round(m.popularity - i.start.popularity), arrivals: sum(i.arrivalHistory) }, mission, score: days ? { total: score.total, displayScore: Math.round(score.total), parts: scoreParts, uncappedTotal: uncapped, capDeduction: Math.max(0, uncapped - score.total), cashCrisisCap: score.cappedByCashCrisis, provisional: s.phase !== "complete" } : null, strengths, risks, advice, weeklyEvidence, monthly: operatingEvidence };
  }
  function getSeasonAssessment(s) {
    if (s.phase !== "complete")
      return wrong();
    const health = getBusinessHealth(s), mission = health.mission;
    const heading = businessHeadline(s);
    const summary = mission.achieved ? `${heading}. You met all of your selected mission targets.` : `${heading}. ${mission.summary} Financial results and mission achievement are separate: missing a mission does not automatically mean your restaurant failed.`;
    const lessons = mission.criteria.filter((r) => r.met === false).map((r) => ({ topic: r.label, observation: r.display, implication: r.meaning, nextSeason: r.action }));
    if (!lessons.length)
      lessons.push({ topic: "Maintain your strengths", observation: mission.summary, implication: "Strong results depend on balancing operating capacity, cost and customer experience.", nextSeason: health.advice[0].action });
    return ok({ headline: heading, summary, missionLabel: mission.achieved ? "Mission achieved" : mission.status === "partly_achieved" ? "Mission partly achieved" : "Mission incomplete", ...health, lessons, decisionEvidence: copy(s.decisionHistory), note: "Recorded observations explain what happened. They do not establish what would have happened under another decision; use a controlled replay for that." });
  }

  // dist/src/guidance.js
  var round2 = (x) => Math.round(x);
  function estimatedArrivals(s) {
    const p = s.plan, i = I(s);
    let weight = b.days[s.day - 1];
    if (s.setup.situationId === "sta_weekend")
      weight *= s.day >= 5 ? 1.2 : (1 - 0.57 * 1.2) / 0.43;
    const promo = p.promotion === "local_ads" ? b.localAdsLift : p.promotion === "loyalty_stamp" ? b.loyaltyLift[s.week - 1] : p.promotion === "weekday_deal" && s.day <= 4 ? b.weekdayDealLift : 0;
    return demand(s) * weight * (1 + promo * Math.min(1, p.promotionBudget / b.promoFullBudget) * (s.setup.situationId === "pro_discount_habit" ? 1.2 : 1) + (i.promoUntil > i.days ? 0.1 : 0)) * (s.setup.situationId === "pro_quiet_weekdays" && s.day <= 4 ? 0.75 : 1);
  }
  function previewPlan(state, plan) {
    const planning = state.phase === "forecast" ? engine.beginPlanning(state) : state.phase === "planning" ? ok(state) : wrong();
    if (!planning.ok)
      return planning;
    const submitted = engine.submitMonthlyPlan(planning.value, plan);
    if (!submitted.ok)
      return submitted;
    const s = submitted.value, i = I(s), p = s.plan, v = vols.indexOf(s.setup.volatility), delay = (s.setup.situationId === "sup_unreliable" ? b.supplierDelay[1] : b.supplierDelay[0]) * b.supplierVolatility[v] * (i.backup ? b.backupDelayMultiplier : 1);
    const weeks = [];
    let totalWages = 0;
    for (let w = 1; w <= 4; w++) {
      const ws = copy(s);
      ws.week = w;
      const wi = I(ws);
      wi.days = I(s).days + (w - 1) * 7;
      let expected = 0, capacity = 0, peak = 0, peakDay = "Mon";
      for (let day = 1; day <= 7; day++) {
        ws.day = day;
        wi.days = I(s).days + (w - 1) * 7 + day - 1;
        const d = estimatedArrivals(ws), c = dailyCapacity(ws);
        expected += d;
        capacity += c;
        if (d / c > peak) {
          peak = d / c;
          peakDay = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][day - 1];
        }
      }
      const catering = s.commitments.filter((c) => c.kind === "catering_booking" && c.status === "open" && c.dueMonth === s.month && c.dueWeek === w).reduce((a, c) => a + round2(c.capacityImpactPct * b.capacity / 100), 0);
      const target = round2(demand(ws) * b.cover[["lean", "standard", "stock_up"].indexOf(p.purchasing)] + catering);
      const wages = round2(b.wages * b.wageFactors[p.staffingHours - 1] * i.wageFactor) + (i.tempUntil >= I(s).days + w * 7 ? b.tempWeeklyWages : 0);
      totalWages += wages;
      weeks.push({ week: w, expectedMeals: round2(expected), lowerDemand: round2(expected * (1 - b.sigma[v])), upperDemand: round2(expected * (1 + b.sigma[v])), capacityMeals: capacity, loadPct: round2(100 * expected / capacity), peakDay, peakLoadPct: round2(peak * 100), stockTargetMeals: target, cateringReservedMeals: catering, wages });
    }
    const first = weeks[0];
    const unit = cost(s);
    const order = Math.max(0, first.stockTargetMeals - s.metrics.stockServings);
    let affordable = Math.min(order, Math.max(0, Math.floor((spend(s) + 0.5) / unit)));
    while (affordable > 0 && round2(affordable * unit) > spend(s))
      affordable--;
    const warnings = [];
    if (weeks.some((w) => w.peakLoadPct > 100))
      warnings.push("On at least one busy day, expected customer demand exceeds kitchen capacity. Longer queues and lost orders are possible.");
    if (weeks.some((w) => w.stockTargetMeals - w.cateringReservedMeals < w.expectedMeals))
      warnings.push("The inventory target is below estimated regular demand in at least one week. Carryover stock may help, but shortages are possible.");
    if (affordable < order)
      warnings.push("Available cash after the reserve cannot fund the entire first-week stock target.");
    if (delay >= 0.15)
      warnings.push("Delivery delays are a material risk; consider backup supply or a stock buffer.");
    if (p.promotion === "weekday_deal")
      warnings.push("Weekday orders receive a 10% discount, even if your promotion budget is small.");
    if (p.promotionBudget > b.promoFullBudget && p.promotion !== "none")
      warnings.push("Promotion budget above $1,000 does not raise modeled demand lift.");
    if (p.training)
      warnings.push("Training is paid now but its capacity and quality benefits begin after the training month.");
    if (p.cashReserve > 0)
      warnings.push("Your reserve protects discretionary spending, not mandatory rent or payroll.");
    if (s.metrics.cash < totalWages + b.rent + b.fixed)
      warnings.push("Cash after upfront spending is below the month\u2019s estimated fixed bills and wages; incoming sales will be important.");
    return ok({ month: s.month, upfrontCost: state.metrics.cash - s.metrics.cash, cashAfterUpfront: s.metrics.cash, spendableCashAfterUpfront: spend(s), reserve: p.cashReserve, menuPrice: Number((b.ticket * (1 + p.priceAdjustPct / 100)).toFixed(2)), ingredientUnitCost: Number(unit.toFixed(2)), deliveryDelayRiskPct: round2(delay * 100), estimatedMonthlyWages: totalWages, monthlyRent: b.rent, otherFixedCosts: b.fixed, firstWeekStock: { targetMeals: first.stockTargetMeals, plannedPurchaseMeals: order, affordablePurchaseMeals: affordable, estimatedPurchaseCost: round2(affordable * unit) }, weeks, warnings, mission: getMissionProgress(state), missionImplications: planMissionNotes(state, weeks, delay, affordable < order), assumptions: "Planning estimates hold current popularity, fatigue and operating settings constant, assume no new event or delay, and exclude queue carryover. Demand band is \xB1 one configured shock standard deviation, not a guaranteed range. Stock target uses base demand, not promotion lift. Actual results vary." });
  }
  function planMissionNotes(state, weeks, delay, shortCash) {
    const notes = [];
    const goal = state.setup.goal, over = weeks.some((w) => w.peakLoadPct > 100), short = weeks.some((w) => w.stockTargetMeals - w.cateringReservedMeals < w.expectedMeals);
    if (goal === "service_quality" || goal === "better_reviews") {
      if (over)
        notes.push("Your service or rating mission is exposed to busy-day overload. Compare a higher staffing level.");
      if (short || delay >= 0.15)
        notes.push("Stock shortages could reduce ratings. Compare coverage and backup supply.");
    }
    if (goal === "controlled_growth" && over)
      notes.push("Your growth mission also requires manageable workload. Compare capacity before adding promotion.");
    if (goal === "reduce_waste") {
      notes.push("Waste is measured across all purchased and starting stock. Compare excess inventory against expected demand without sacrificing reviews.");
    }
    if (goal === "cash_stability") {
      notes.push("The mission measures the lowest actual cash balance, not just the reserve setting. Mandatory costs can still reduce cash below the target.");
      if (shortCash)
        notes.push("The first stock purchase is cash-constrained; review upfront commitments.");
    }
    return notes.length ? notes : ["No specific mission warning from these estimates. Demand shocks and events may still change the outcome."];
  }
  function previewChoice(state, choiceId) {
    if (state.phase !== "awaiting_choice" || !state.pendingDecision)
      return wrong();
    const c = state.pendingDecision.choices.find((x) => x.id === choiceId);
    if (!c)
      return err("UNKNOWN_CHOICE", "Unknown option");
    if (!c.enabled)
      return err("UNKNOWN_CHOICE", c.disabledReason ?? "Unavailable option");
    const resolved = engine.resolveChoice(state, state.pendingDecision.eventId, choiceId);
    if (!resolved.ok)
      return resolved;
    return ok({ choiceId, tradeoff: tradeoff(state, state.pendingDecision.templateId, c.label, state.pendingDecision.whyNow.startsWith("Opening situation."), choiceId), immediate: changes(state, resolved.value), newCommitments: copy(resolved.value.commitments.filter((x) => !state.commitments.some((y) => y.id === x.id))), summary: resolved.value.decisionHistory.at(-1).resultSummary, missionBefore: getMissionProgress(state), missionAfter: getMissionProgress(resolved.value), assumptions: "Exact immediate effect of this choice on a copy of the current state. Does not advance time or reveal future random events; later outcomes depend on subsequent decisions and demand." });
  }
  function getBriefing(state) {
    const x = briefing(state.setup.situationId);
    return { ...copy(x), goal: goalHelp[state.setup.goal], constraint: constraintHelp[state.setup.constraint], volatility: volatilityHelp[state.setup.volatility], metrics: copy(state.metrics), missionProgress: getMissionProgress(state) };
  }
  function getReviewGuide(state) {
    const r = state.monthReviews.at(-1);
    if (!r)
      return void 0;
    const i = I(state), month = months.indexOf(r.month), start = month * 28, end = start + 28;
    const demand2 = i.arrivalHistory.slice(start, end).reduce((a, x) => a + x, 0);
    const entries = state.ledger.filter((x) => x.month === r.month);
    const costs = entries.filter((x) => x.profitDelta < 0).reduce((a, x) => a - x.profitDelta, 0);
    return { month: r.month, customersArrived: demand2, revenue: r.revenue, recognizedExpenses: costs, profit: r.profit, cashChange: r.cashEnd - r.cashStart, reviewChange: Number((r.reviewsEnd - r.reviewsStart).toFixed(1)), popularityChange: Number((r.popularityEnd - r.popularityStart).toFixed(2)), cashVsProfit: "Stock purchases reduce cash immediately but are recognized as expenses when ingredients are used or discarded. Deposits may arrive before revenue is recognized.", decisions: copy(state.decisionHistory.filter((d) => d.month === r.month)), explanations: copy(r.explanations), commitments: copy(r.carriedForward), nextMonthRisks: copy(r.nextMonthRisks), missionProgress: getMissionProgress(state), note: "These are observed results, not estimates of what would have happened under another decision." };
  }
  function getNextStep(state) {
    const phase = state.phase;
    switch (phase) {
      case "forecast":
        return { title: "Understand the month", body: "Read the demand outlook and any upcoming commitments. Your task is to prepare, not predict every surprise.", action: "Open monthly planning" };
      case "planning":
        return { title: "Build your operating plan", body: "Start with expected demand and busy-day capacity. Compare wages, inventory coverage and spendable cash before confirming. You can change the plan until you submit it.", action: "Preview and confirm plan" };
      case "running":
        return { title: "Watch your restaurant operate", body: "Advance a day or a week. Watch customers waiting, ingredients running low and available cash. Use offered adjustments if the plan needs a change.", action: "Advance time" };
      case "awaiting_choice":
        return { title: "Make a trade-off", body: "Read why this situation matters, compare the options and check their immediate effects. There is no single best choice in every situation.", action: "Choose a response" };
      case "month_review":
        return { title: "Learn from the month", body: "Compare revenue, profit and cash. Review what changed and the commitments that carry forward. Use these results to prepare your next plan.", action: "Continue campaign" };
      case "complete":
        return { title: "Review your season", body: "Review your goal and score breakdown. Retry the same season to explore a different strategy under the same starting seed.", action: "View results" };
    }
  }
  function comparePlans(state, first, second) {
    const a = previewPlan(state, first);
    if (!a.ok)
      return a;
    const z = previewPlan(state, second);
    if (!z.ok)
      return z;
    return ok({ first: a.value, second: z.value, delta: { upfrontCost: z.value.upfrontCost - a.value.upfrontCost, estimatedMonthlyWages: z.value.estimatedMonthlyWages - a.value.estimatedMonthlyWages, firstWeekCapacity: z.value.weeks[0].capacityMeals - a.value.weeks[0].capacityMeals, firstWeekStockPurchase: z.value.firstWeekStock.estimatedPurchaseCost - a.value.firstWeekStock.estimatedPurchaseCost }, note: "Comparisons are planning estimates, not guaranteed outcome predictions." });
  }
  var guidance = { comparePlans, replayDecision, getMissionProgress, getBusinessHealth, getSeasonAssessment, getBriefing, previewPlan, previewChoice, getReviewGuide, getNextStep, getGlossary: () => copy(glossary), getPlanningHelp: () => copy(planningHelp) };

  // dist/src/index.js
  var engine = {
    contractVersion: "1.0.0",
    engineVersion: "1.0.2",
    getCatalog: () => copy(catalog),
    createCampaign: create,
    getForecast(s) {
      return { month: s.month, role: text.forecastRoles[months.indexOf(s.month)], demandOutlook: ["low", "growing", "peak", "slowing"][months.indexOf(s.month)], expectedLoadPct: Math.round(b.demand * (b.season[months.indexOf(s.month)].reduce((a, z) => a + z, 0) / 4) * (b.popularityBase + b.popularityMultiplier * s.metrics.popularity / 100) / (b.capacity * I(s).capacityFactor * (activeTraining(s) ? b.trainingCapacityMultiplier : 1)) * 100), knownEvents: text.forecastEvents[months.indexOf(s.month)].slice(0, s.setup.volatility === "unpredictable" ? 1 : 2), risks: [getMissionProgress(s).summary, ...getMissionProgress(s).criteria.map((c) => c.display), ...s.metrics.supplierTrust < 65 && !I(s).backup ? ["Supplier relationship is weak; delayed deliveries can leave you short of ingredients."] : [], ...s.metrics.cash < b.goalThresholds.reserve ? ["Cash is low; check upcoming payroll, rent and stock costs."] : [], ...s.metrics.avgWaitMinutes > b.goalThresholds.wait ? ["Customers have waited longer than 15 minutes on average this season; check peak-day staffing."] : [], ...s.month === "dec" ? ["Holiday demand can exceed daily kitchen capacity even when the weekly average looks manageable."] : [], ...s.month === "jan" ? ["Demand slows after the holidays; review purchasing and staffing before committing cash."] : []], commitmentsDue: copy(s.commitments.filter((c) => c.status === "open" && c.dueMonth === s.month)), reliability: { steady: "high", variable: "medium", unpredictable: "low" }[s.setup.volatility] };
    },
    beginPlanning(s) {
      return s.phase === "forecast" ? ok({ ...copy(s), phase: "planning" }) : wrong();
    },
    submitMonthlyPlan(s, p) {
      var _a;
      if (s.phase !== "planning")
        return wrong();
      if (!p || !["lean", "standard", "stock_up"].includes(p.purchasing) || ![1, 2, 3, 4, 5].includes(p.staffingHours) || !["none", "weekday_deal", "loyalty_stamp", "local_ads"].includes(p.promotion) || typeof p.training !== "boolean" || typeof p.backupSupplier !== "boolean" || !Number.isInteger(p.priceAdjustPct) || p.priceAdjustPct < -10 || p.priceAdjustPct > 15 || !Number.isInteger(p.promotionBudget) || p.promotionBudget < 0 || p.promotionBudget > 2e3 || !Number.isInteger(p.cashReserve) || p.cashReserve < 0 || p.cashReserve > Math.max(0, s.metrics.cash))
        return err("INVALID_PLAN", "Invalid monthly plan");
      s = copy(s);
      s.plan = copy(p);
      if ((p.backupSupplier && !I(s).backup ? b.backupFee : 0) + (p.training ? b.trainingCost : 0) + (p.promotion === "none" ? 0 : p.promotionBudget) > spend(s))
        return err("INVALID_PLAN", "Insufficient spendable cash");
      I(s).backup = p.backupSupplier || I(s).backup;
      if (I(s).backup)
        ledger(s, "other", -b.backupFee, -b.backupFee, "Backup supplier");
      if (p.training) {
        ledger(s, "other", -b.trainingCost, -b.trainingCost, "Training");
        if (!I(s).training)
          I(s).trainingMonth = months.indexOf(s.month);
        I(s).training = true;
      }
      if (p.promotion !== "none")
        ledger(s, "promotion", -p.promotionBudget, -p.promotionBudget, "Promotion");
      I(s).adjustmentUsed = [];
      ((_a = I(s)).planLog ?? (_a.planLog = [])).push({ month: s.month, plan: copy(p) });
      s.phase = "running";
      return ok(s);
    },
    advance(s, r) {
      if (s.phase !== "running")
        return wrong();
      if (!r || !["next_day", "next_week", "next_stop"].includes(r.until))
        return err("INVALID_PLAN", "Invalid advance");
      s = copy(s);
      const snapshots = [];
      let stoppedBecause = "day_done";
      do {
        const snap = step(s);
        snapshots.push(snap);
        const end = s.day === 7 && s.week === 4;
        if (end) {
          review(s);
          stoppedBecause = "month_review";
          break;
        }
        card(s);
        if (s.day === 7) {
          s.day = 1;
          s.week = s.week + 1;
          stoppedBecause = "week_done";
        } else {
          s.day = s.day + 1;
          stoppedBecause = "day_done";
        }
        if (s.phase === "awaiting_choice") {
          stoppedBecause = "decision";
          break;
        }
        if (r.until === "next_day" || r.until === "next_week" && snap.day === 7)
          break;
      } while (s.phase === "running");
      const observations = [];
      s.availableAdjustments = [];
      if (s.phase === "running") {
        const i = I(s);
        if (s.metrics.avgWaitMinutes > 20 && !i.adjustmentUsed.includes("extra_staff") && s.plan.staffingHours < 5) {
          s.availableAdjustments.push({ id: "extra_staff", label: "Add staffing", effectSummary: "Increase staffing one level; weekly wages increase." });
          observations.push({ id: `o${i.days}_wait`, month: s.month, week: s.week, text: `Season-average wait is ${s.metrics.avgWaitMinutes} minutes. More staff may help on upcoming busy days, but wages rise.`, severity: "warning", adjustmentId: "extra_staff" });
        }
        if (s.metrics.stockServings < 30 && spend(s) >= 50 && !i.adjustmentUsed.includes("top_up")) {
          s.availableAdjustments.push({ id: "top_up", label: "Top up stock", effectSummary: "Buy up to $300 of stock without spending reserve." });
          observations.push({ id: `o${i.days}_stock`, month: s.month, week: s.week, text: `Only ${s.metrics.stockServings} servings remain in stock, including any reserved stock. A top-up uses cash but can reduce shortages.`, severity: "warning", adjustmentId: "top_up" });
        }
      }
      return ok({ state: s, snapshots, observations, stoppedBecause });
    },
    applyAdjustment(s, id) {
      if (s.phase !== "running")
        return wrong();
      if (!s.availableAdjustments.some((x) => x.id === id))
        return err("UNKNOWN_ADJUSTMENT", `Unavailable adjustment ${id}`);
      s = copy(s);
      if (id === "extra_staff")
        s.plan.staffingHours = Math.min(5, s.plan.staffingHours + 1);
      else if (id === "top_up")
        buy(s, Math.floor(300 / cost(s)), "Mid-month stock top-up", 300);
      else
        return err("UNKNOWN_ADJUSTMENT", "Unknown adjustment");
      I(s).adjustmentUsed.push(id);
      s.availableAdjustments = s.availableAdjustments.filter((x) => x.id !== id);
      return ok(s);
    },
    resolveChoice,
    continueToNextMonth(s) {
      if (s.phase !== "month_review")
        return wrong();
      s = copy(s);
      if (s.month === "jan") {
        s.phase = "complete";
        return ok(s);
      }
      s.month = months[months.indexOf(s.month) + 1];
      s.week = 1;
      s.day = 1;
      s.phase = "forecast";
      s.metrics.profitMonth = 0;
      I(s).monthStart = copy(s.metrics);
      I(s).monthEvents = 0;
      delete s.plan;
      return ok(s);
    },
    getSeasonResult,
    summarizeRun(s, savedAtIso) {
      const r = engine.getSeasonResult(s);
      return r.ok ? ok({ runId: `${s.campaignId}_${s.runNumber}`, savedAtIso, result: r.value }) : r;
    },
    restart,
    serialize,
    deserialize
  };
  return __toCommonJS(index_exports);
})();

var RushHourPreviousModule = RushHourModule;
"use strict";
var RushHourModule = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc2) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc2 = __getOwnPropDesc(from, key)) || desc2.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // dist/src/index.js
  var index_exports = {};
  __export(index_exports, {
    engine: () => engine,
    guidance: () => guidance,
    strategic: () => strategic
  });

  // dist/src/data.js
  var b = {
    "cash": 12e3,
    "demand": 420,
    "ticket": 14,
    "cost": 0.35,
    "capacity": 480,
    "wages": 1625,
    "rent": 3e3,
    "fixed": 1e3,
    "season": [
      [
        0.8,
        0.84,
        0.87,
        0.89
      ],
      [
        0.95,
        1.02,
        1.08,
        1.15
      ],
      [
        1.25,
        1.35,
        1.42,
        1.38
      ],
      [
        0.9,
        0.78,
        0.68,
        0.64
      ]
    ],
    "days": [
      0.1,
      0.1,
      0.11,
      0.12,
      0.18,
      0.22,
      0.17
    ],
    "capacityFactors": [
      0.7,
      0.85,
      1,
      1.15,
      1.28
    ],
    "wageFactors": [
      0.72,
      0.86,
      1,
      1.2,
      1.4
    ],
    "sigma": [
      0.05,
      0.12,
      0.22
    ],
    "cover": [
      0.85,
      1.05,
      1.35
    ],
    "eventImpact": [
      0.7,
      1,
      1.5
    ],
    "positiveShare": [
      0.35,
      0.4,
      0.45
    ],
    "eventCosts": {
      "emergencyStock": 600,
      "substituteCover": 0.5,
      "standardResponse": 250
    },
    "backupFee": 250,
    "backupCostMultiplier": 1.04,
    "trainingCost": 300,
    "tempWeeklyWages": 250,
    "tempDurationDays": 21,
    "tempCapacityMultiplier": 1.15,
    "trainingCapacityMultiplier": 1.05,
    "overdraftFee": 100,
    "spoilageRate": 0.08,
    "perishableShare": 0.6,
    "supplierDelay": [
      0.1,
      0.3
    ],
    "supplierVolatility": [
      0.6,
      1,
      1.5
    ],
    "backupDelayMultiplier": 0.3,
    "priceElasticity": 1.2,
    "sensitiveElasticity": 1.8,
    "popularityBase": 0.7,
    "popularityMultiplier": 0.6,
    "weekdayDealLift": 0.12,
    "weekdayDealDiscount": 0.1,
    "loyaltyLift": [
      0.04,
      0.06,
      0.08,
      0.1
    ],
    "localAdsLift": 0.1,
    "promoFullBudget": 1e3,
    "promoWeeklyPopularity": 2,
    "queueLimit": 40,
    "walkAwayShare": 0.5,
    "baseWait": 8,
    "waitFactor": 40,
    "waitThreshold": 0.8,
    "waitExponent": 1.5,
    "fatigueCapacityFactor": 0.5,
    "fatigueChange": 0.04,
    "utilisationThreshold": 1.05,
    "trainingReviewBonus": 0.1,
    "satisfactionBase": 4.6,
    "waitPenalty": 0.035,
    "stockoutPenalty": 1.2,
    "qualityPenalty": 0.8,
    "fairPriceThreshold": 5,
    "highPricePenalty": 0.04,
    "discountFairness": 0.02,
    "reviewSmoothing": 0.25,
    "popularityReviewFactor": 4,
    "popularityReviewNeutral": 3.5,
    "popularityReviewScale": 1.5,
    "popularityDecay": 1,
    "moralePenalty": 6,
    "moraleBonus": 3,
    "moraleBonusUtilisation": 0.95,
    "trustGain": 3,
    "scoreWeights": {
      "reviews": 0.3,
      "profit": 0.3,
      "popularity": 0.25,
      "goal": 0.15
    },
    "goalThresholds": {
      "reserve": 2e3,
      "wait": 15,
      "reviewServiceGain": 0.3,
      "growth": 15,
      "utilisation": 1.05,
      "waste": 6,
      "reviewWasteTolerance": 0.1,
      "reviewGain": 0.5,
      "reviewTargetCeiling": 4.6
    },
    "scoreProfitMargin": 0.15,
    "scoreReviewMin": 2.5,
    "scoreReviewMax": 4.8,
    "scorePopularityOffset": 15,
    "scorePopularityRange": 45,
    "crisisScoreCap": 60
  };
  var situations = [
    {
      "id": "sup_unreliable",
      "title": "Unreliable main supplier",
      "summary": "supplierTrust 45; delay chance 30%",
      "opening": "Delivery warning before the first busy weekend",
      "challenge": "supply_inventory",
      "keywords": [
        "unreliable",
        "main",
        "supplier"
      ],
      "startingHighlights": [
        "supplierTrust 45; delay chance 30%"
      ],
      "openingTemplateId": "supplier_delay_warning",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "sup_spoilage",
      "title": "Spoilage after a big stock-up",
      "summary": "$3,500 extra aging stock; cash -$2,500",
      "opening": "Stock is ageing; sell, discount or hold?",
      "challenge": "supply_inventory",
      "keywords": [
        "spoilage",
        "after",
        "a",
        "big",
        "stock-up"
      ],
      "startingHighlights": [
        "$3,500 extra aging stock; cash -$2,500"
      ],
      "openingTemplateId": "spoilage_risk",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "sup_single",
      "title": "Single supplier, no backup",
      "summary": "backup unavailable until month 2 unless bought",
      "opening": "Supplier raises prices with short notice",
      "challenge": "supply_inventory",
      "keywords": [
        "single",
        "supplier,",
        "no",
        "backup"
      ],
      "startingHighlights": [
        "backup unavailable until month 2 unless bought"
      ],
      "openingTemplateId": "supplier_price_hike",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "pro_quiet_weekdays",
      "title": "Quiet weekdays",
      "summary": "Mon to Thu demand x0.75; staff idle",
      "opening": "Offer to test a weekday deal",
      "challenge": "promotion_demand",
      "keywords": [
        "quiet",
        "weekdays"
      ],
      "startingHighlights": [
        "Mon to Thu demand x0.75; staff idle"
      ],
      "openingTemplateId": "weekday_slump",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "pro_discount_habit",
      "title": "Discount dependence",
      "summary": "popularity 60; margin thin; promoMult sensitive",
      "opening": "Regulars only come on deal days",
      "challenge": "promotion_demand",
      "keywords": [
        "discount",
        "dependence"
      ],
      "startingHighlights": [
        "popularity 60; margin thin; promoMult sensitive"
      ],
      "openingTemplateId": "discount_regret",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "pro_unknown",
      "title": "Great food, few people know",
      "summary": "popularity 25; reviews 4.5",
      "opening": "A local blogger wants a visit",
      "challenge": "promotion_demand",
      "keywords": [
        "great",
        "food,",
        "few",
        "people",
        "know"
      ],
      "startingHighlights": [
        "popularity 25; reviews 4.5"
      ],
      "openingTemplateId": "viral_local_mention",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "sta_peak_slow",
      "title": "Peak-hour slowdown",
      "summary": "capacity -10%; utilisation near 1.0 in weekends",
      "opening": "Friday queue passes 30 minutes",
      "challenge": "staffing_capacity",
      "keywords": [
        "peak-hour",
        "slowdown"
      ],
      "startingHighlights": [
        "capacity -10%; utilisation near 1.0 in weekends"
      ],
      "openingTemplateId": "promo_success_overload",
      "openingDay": 5,
      "openingChoices": []
    },
    {
      "id": "sta_turnover",
      "title": "High staff turnover",
      "summary": "morale 40; wage +5%",
      "opening": "Two staff hand in notice",
      "challenge": "staffing_capacity",
      "keywords": [
        "high",
        "staff",
        "turnover"
      ],
      "startingHighlights": [
        "morale 40; wage +5%"
      ],
      "openingTemplateId": "staff_absence",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "sta_weekend",
      "title": "Weekend chaos",
      "summary": "day weights shift +20% to Fri to Sun",
      "opening": "Saturday booking collides with a staff gap",
      "challenge": "staffing_capacity",
      "keywords": [
        "weekend",
        "chaos"
      ],
      "startingHighlights": [
        "day weights shift +20% to Fri to Sun"
      ],
      "openingTemplateId": "group_booking_walkin",
      "openingDay": 6,
      "openingChoices": []
    },
    {
      "id": "pri_cost_rise",
      "title": "Ingredient costs rising",
      "summary": "ingredient cost 39%; elasticity 1.2",
      "opening": "Supplier notice of another increase",
      "challenge": "pricing_profit",
      "keywords": [
        "ingredient",
        "costs",
        "rising"
      ],
      "startingHighlights": [
        "ingredient cost 39%; elasticity 1.2"
      ],
      "openingTemplateId": "cost_rise_notice",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "pri_underpriced",
      "title": "Underpriced best-seller",
      "summary": "best-seller 30% of orders at margin 45% of normal",
      "opening": "Regulars love the dish; raise its price?",
      "challenge": "pricing_profit",
      "keywords": [
        "underpriced",
        "best-seller"
      ],
      "startingHighlights": [
        "best-seller 30% of orders at margin 45% of normal"
      ],
      "openingTemplateId": "price_complaint",
      "openingDay": 3,
      "openingChoices": [
        "Raise best-seller price",
        "Keep price",
        "Reduce portion"
      ]
    },
    {
      "id": "pri_sensitive",
      "title": "Price-sensitive neighbourhood",
      "summary": "elasticity 1.8; reviews 4.2",
      "opening": "Neighbouring spot cuts prices",
      "challenge": "pricing_profit",
      "keywords": [
        "price-sensitive",
        "neighbourhood"
      ],
      "startingHighlights": [
        "elasticity 1.8; reviews 4.2"
      ],
      "openingTemplateId": "rival_promo",
      "openingDay": 3,
      "openingChoices": []
    },
    {
      "id": "exp_slow_service",
      "title": "Good food, slow service",
      "summary": "reviews 3.7 mostly from waits; capacity -5%",
      "opening": "A review mentions a 40-minute wait",
      "challenge": "experience_reputation",
      "keywords": [
        "good",
        "food,",
        "slow",
        "service"
      ],
      "startingHighlights": [
        "reviews 3.7 mostly from waits; capacity -5%"
      ],
      "openingTemplateId": "review_blowup",
      "openingDay": 3,
      "openingChoices": [
        "Adjust staffing",
        "Simplify menu",
        "Apologize"
      ]
    },
    {
      "id": "exp_inconsistent",
      "title": "Inconsistent quality",
      "summary": "qualityIssueShare 12% until training",
      "opening": "A dish comes out wrong for a regular",
      "challenge": "experience_reputation",
      "keywords": [
        "inconsistent",
        "quality"
      ],
      "startingHighlights": [
        "qualityIssueShare 12% until training"
      ],
      "openingTemplateId": "review_blowup",
      "openingDay": 3,
      "openingChoices": [
        "Retrain staff",
        "Replace dish",
        "Apologize"
      ]
    },
    {
      "id": "exp_low_repeat",
      "title": "Few repeat customers",
      "summary": "loyalty low: popularity decays 2 per week",
      "opening": "Loyalty stamp idea from a customer",
      "challenge": "experience_reputation",
      "keywords": [
        "few",
        "repeat",
        "customers"
      ],
      "startingHighlights": [
        "loyalty low: popularity decays 2 per week"
      ],
      "openingTemplateId": "loyal_regulars_feedback",
      "openingDay": 3,
      "openingChoices": [
        "Start loyalty stamps",
        "Ask for a referral",
        "Keep current plan"
      ]
    }
  ];
  var events = [
    {
      "id": "supplier_delay_warning",
      "condition": "Trust low, no backup",
      "choices": [
        "Emergency stock",
        "simplify menu",
        "sign backup"
      ],
      "followup": "backup_supplier_offer"
    },
    {
      "id": "supplier_price_hike",
      "condition": "Nov or Dec, no fixed-price contract",
      "choices": [
        "Lock price now",
        "absorb",
        "switch"
      ],
      "followup": "cost_rise_notice"
    },
    {
      "id": "backup_supplier_offer",
      "condition": "After 1 resolved without backup",
      "choices": [
        "Sign",
        "decline"
      ],
      "followup": "supplier_trust change"
    },
    {
      "id": "supplier_early_payment_demand",
      "condition": "Cash low after a stock-up or contract",
      "choices": [
        "Pay now",
        "negotiate",
        "reduce order"
      ],
      "followup": "overdraft risk"
    },
    {
      "id": "spoilage_risk",
      "condition": "Stock above 1.3x demand in a quiet week",
      "choices": [
        "Discount",
        "donate",
        "hold"
      ],
      "followup": "waste entries"
    },
    {
      "id": "delivery_substitute_offer",
      "condition": "Delay occurs",
      "choices": [
        "Accept substitute at small saving"
      ],
      "followup": "review effect"
    },
    {
      "id": "staff_absence",
      "condition": "Morale below 50 or random",
      "choices": [
        "Cover shifts",
        "temp worker",
        "close early"
      ],
      "followup": "burnout"
    },
    {
      "id": "staff_burnout",
      "condition": "Utilisation >1.05 for 2 weeks",
      "choices": [
        "Rest day",
        "bonus",
        "ignore"
      ],
      "followup": "turnover"
    },
    {
      "id": "temp_staff_offer",
      "condition": "December or after 7/8",
      "choices": [
        "Hire temp for 3 weeks"
      ],
      "followup": "hire_cost_regret"
    },
    {
      "id": "training_payoff",
      "condition": "Training bought in October, December",
      "choices": [
        "Use in rush"
      ],
      "followup": "capacity bonus applies"
    },
    {
      "id": "weekday_slump",
      "condition": "Weekday utilisation < 0.6",
      "choices": [
        "Run weekday deal",
        "cut hours"
      ],
      "followup": "discount_regret"
    },
    {
      "id": "viral_local_mention",
      "condition": "Random; higher weight when unpredictable",
      "choices": [
        "Lean in",
        "stay steady"
      ],
      "followup": "promo_success_overload"
    },
    {
      "id": "promo_success_overload",
      "condition": "Promotion lift pushes utilisation >1.1",
      "choices": [
        "Limit orders",
        "add staff",
        "push on"
      ],
      "followup": "review blowup"
    },
    {
      "id": "discount_regret",
      "condition": "Discount orders >35% of weekday orders",
      "choices": [
        "End deal",
        "keep",
        "swap to loyalty"
      ],
      "followup": "popularity change"
    },
    {
      "id": "catering_booking_offer",
      "condition": "Nov or Dec, capacity headroom or not",
      "choices": [
        "Accept",
        "negotiate smaller",
        "decline"
      ],
      "followup": "catering_deposit_due, catering_delivery_day"
    },
    {
      "id": "group_booking_walkin",
      "condition": "Random, weekend",
      "choices": [
        "Accept group",
        "decline"
      ],
      "followup": "kitchen backlog"
    },
    {
      "id": "rival_promo",
      "condition": "Rule-based rival reacts to your prices",
      "choices": [
        "Match",
        "ignore",
        "differentiate"
      ],
      "followup": "rival_copies_offering"
    },
    {
      "id": "rival_copies_offering",
      "condition": "After premium or loyalty move",
      "choices": [
        "Respond",
        "hold"
      ],
      "followup": "market share"
    },
    {
      "id": "price_complaint",
      "condition": "priceAdjustPct > 8 and reviews falling",
      "choices": [
        "Hold",
        "roll back",
        "explain value"
      ],
      "followup": "review effect"
    },
    {
      "id": "cost_rise_notice",
      "condition": "Ingredient cost up",
      "choices": [
        "Raise prices",
        "shrink portions",
        "absorb"
      ],
      "followup": "price_complaint"
    },
    {
      "id": "review_blowup",
      "condition": "Reviews drop 0.3+ in 2 weeks",
      "choices": [
        "Respond",
        "compensate",
        "ignore"
      ],
      "followup": "popularity change"
    },
    {
      "id": "loyal_regulars_feedback",
      "condition": "Reviews >= 4.3",
      "choices": [
        "Ask for a referral",
        "thank only"
      ],
      "followup": "popularity gain"
    },
    {
      "id": "holiday_party_rush",
      "condition": "December week 2 to 3",
      "choices": [
        "Take bookings",
        "cap at capacity"
      ],
      "followup": "kitchen backlog"
    },
    {
      "id": "january_cash_squeeze",
      "condition": "January, cash low, commitments open",
      "choices": [
        "Cut hours",
        "negotiate",
        "use reserve"
      ],
      "followup": "hire_cost_regret"
    },
    {
      "id": "stock_clearance_choice",
      "condition": "January, excess stock",
      "choices": [
        "Special menu",
        "donate",
        "hold"
      ],
      "followup": "waste entries"
    },
    {
      "id": "hire_cost_regret",
      "condition": "January, December hires still on payroll",
      "choices": [
        "End temp",
        "keep",
        "retrain"
      ],
      "followup": "wage commitments"
    },
    {
      "id": "weekly_cost_check",
      "condition": "A routine review of the next stock order is due. No new supplier failure is implied.",
      "choices": [
        "Keep purchasing",
        "Move to lean purchasing",
        "Move to standard purchasing"
      ],
      "followup": "Next weekly purchase"
    },
    {
      "id": "service_check",
      "condition": "A routine service planning check is due. No new staffing failure is implied.",
      "choices": [
        "Keep staffing",
        "Add hours",
        "Reduce hours"
      ],
      "followup": "Next operating day"
    }
  ];
  var text = {
    "forecastRoles": [
      "Prepare",
      "Grow",
      "Survive",
      "Recover"
    ],
    "forecastEvents": [
      [
        "Opening challenge",
        "Regular weekly deliveries"
      ],
      [
        "Growing demand",
        "Possible catering enquiries"
      ],
      [
        "Holiday rush",
        "Potential staff and kitchen pressure"
      ],
      [
        "Post-holiday slowdown",
        "Review outstanding commitments"
      ]
    ],
    "highlights": {
      "retry": "Try adjusting staffing and purchasing on your next run.",
      "cateringMet": "A catering booking delivered on time, using reserved kitchen capacity.",
      "cateringFailed": "A catering booking could not be delivered; the deposit was refunded.",
      "cashCrisis": "At least one month ended with negative cash.",
      "goalAchieved": "You achieved the selected season goal."
    }
  };
  var playerGuidance = {
    "briefings": {
      "sup_unreliable": {
        "title": "Your main supplier is unreliable",
        "body": "Deliveries may arrive late, leaving you unable to serve customers even when your kitchen has room.",
        "startingCondition": "Supplier trust starts at 45/100; base delivery delay risk is 30% before volatility or backup protection.",
        "mission": "Protect ingredient availability without overspending.",
        "watch": [
          "Stock",
          "supplier trust",
          "cash"
        ]
      },
      "sup_spoilage": {
        "title": "You have too much aging stock",
        "body": "Ingredients already in storage may spoil before you can sell them.",
        "startingCondition": "You start with 714 servings and $9,500 cash. Existing stock is valued at $3,500.",
        "mission": "Use existing stock before buying more; protect cash and reviews.",
        "watch": [
          "Stock",
          "waste",
          "cash"
        ]
      },
      "sup_single": {
        "title": "You rely on one supplier",
        "body": "A single supplier can raise prices or interrupt deliveries without a convenient alternative.",
        "startingCondition": "A backup supplier is restricted for the opening warning in October unless already arranged.",
        "mission": "Balance price certainty, supplier trust and cash.",
        "watch": [
          "Supplier trust",
          "ingredient cost",
          "cash"
        ]
      },
      "pro_quiet_weekdays": {
        "title": "Weekdays are too quiet",
        "body": "Your restaurant has fewer customers early in the week, leaving staff and kitchen capacity unused.",
        "startingCondition": "Monday\u2013Thursday demand is 25% below the otherwise expected level.",
        "mission": "Attract weekday customers without giving away too much margin.",
        "watch": [
          "Demand",
          "wages",
          "profit"
        ]
      },
      "pro_discount_habit": {
        "title": "Customers wait for discounts",
        "body": "Your restaurant is well known, but discount-driven demand can reduce earnings per order.",
        "startingCondition": "Popularity starts at 60/100; this situation responds more strongly to promotions.",
        "mission": "Build repeat demand while protecting earnings per meal.",
        "watch": [
          "Profit",
          "popularity",
          "promotion costs"
        ]
      },
      "pro_unknown": {
        "title": "Great food, but few people know you",
        "body": "Customers who visit like your food, but awareness is low.",
        "startingCondition": "Reviews start at 4.5/5 and popularity at 25/100.",
        "mission": "Grow awareness without overwhelming the kitchen.",
        "watch": [
          "Popularity",
          "reviews",
          "capacity"
        ]
      },
      "sta_peak_slow": {
        "title": "Your kitchen struggles at busy times",
        "body": "Orders arrive faster than your kitchen can prepare them, especially on busy days.",
        "startingCondition": "Kitchen capacity is 10% below normal.",
        "mission": "Serve more of the rush without making labor costs unsustainable.",
        "watch": [
          "Wait times",
          "staffing",
          "reviews"
        ]
      },
      "sta_turnover": {
        "title": "Your team is stretched",
        "body": "Low staff morale and higher labor costs make the restaurant harder to run.",
        "startingCondition": "Staff morale starts at 40/100; base wages are 5% higher.",
        "mission": "Protect team morale while keeping payroll affordable.",
        "watch": [
          "Morale",
          "wages",
          "waiting time"
        ]
      },
      "sta_weekend": {
        "title": "Weekends are unusually busy",
        "body": "A larger share of customers visits Friday through Sunday; weekdays are quieter in comparison.",
        "startingCondition": "Weekend demand weights are 20% higher than normal; weekday weights are reduced.",
        "mission": "Prepare for peak days rather than just average weekly demand.",
        "watch": [
          "Peak-day capacity",
          "stock",
          "waits"
        ]
      },
      "pri_cost_rise": {
        "title": "Ingredients are getting expensive",
        "body": "Food costs are eating into the money you keep from every order.",
        "startingCondition": "Ingredient cost starts at 39% of the $14 base ticket, rather than 35%.",
        "mission": "Restore margin without driving customers away.",
        "watch": [
          "Ingredient cost",
          "prices",
          "reviews"
        ]
      },
      "pri_underpriced": {
        "title": "Your best-seller earns too little",
        "body": "A popular dish has weak margins; many sales do not necessarily translate into strong profit.",
        "startingCondition": "The scenario models a higher blended ingredient cost.",
        "mission": "Improve profit per order while retaining customers.",
        "watch": [
          "Prices",
          "profit",
          "reviews"
        ]
      },
      "pri_sensitive": {
        "title": "Customers are sensitive to prices",
        "body": "Even small price changes can affect how many customers choose your restaurant.",
        "startingCondition": "Demand reacts more strongly to price changes; reviews start at 4.2/5.",
        "mission": "Find a price that preserves demand and margin.",
        "watch": [
          "Demand",
          "price",
          "profit"
        ]
      },
      "exp_slow_service": {
        "title": "Good food, slow service",
        "body": "Guests are frustrated by waiting, even though they like the food.",
        "startingCondition": "Reviews start at 3.7/5 and capacity is 5% below normal.",
        "mission": "Improve service speed without overspending.",
        "watch": [
          "Waits",
          "reviews",
          "staffing"
        ]
      },
      "exp_inconsistent": {
        "title": "Food quality is inconsistent",
        "body": "Some orders fall short of customers\u2019 expectations, which can harm reviews.",
        "startingCondition": "The model applies a 12% quality-issue share until training becomes active.",
        "mission": "Improve consistency while keeping costs manageable.",
        "watch": [
          "Training",
          "reviews",
          "cash"
        ]
      },
      "exp_low_repeat": {
        "title": "Customers rarely return",
        "body": "You need more repeat visits to maintain awareness and demand over time.",
        "startingCondition": "Popularity decays twice as quickly as normal each week.",
        "mission": "Build repeat business and customer loyalty.",
        "watch": [
          "Popularity",
          "reviews",
          "promotions"
        ]
      }
    },
    "cards": {
      "supplier_delay_warning": {
        "title": "Delivery at risk",
        "body": "Your usual supplier may not deliver as expected. Missing ingredients can mean lost orders.",
        "choices": {
          "Emergency stock": "Buy extra ingredients now; protects available stock but ties up cash.",
          "simplify menu": "Temporarily increase kitchen capacity by simplifying the menu; reviews take a small hit.",
          "sign backup": "Arrange backup supply; lowers delivery risk but adds recurring fees and ingredient costs."
        }
      },
      "supplier_price_hike": {
        "title": "Supplier raises prices",
        "body": "Ingredients may become more expensive. Decide how much price uncertainty you can tolerate.",
        "choices": {
          "Lock price now": "Pay to lock supplier pricing; prevents later price-hike warnings.",
          "absorb": "Avoid an upfront fee, but ingredient costs rise.",
          "switch": "Try a different supplier; no upfront fee, but supplier trust falls."
        }
      },
      "backup_supplier_offer": {
        "title": "A backup supplier is available",
        "body": "An alternative supplier can reduce delivery risk, but reliability comes at a cost.",
        "choices": {
          "Sign": "Arrange backup supply; lower delay risk in exchange for recurring fees and higher ingredient costs.",
          "decline": "Do not sign; avoid the fee but keep current delivery exposure."
        }
      },
      "supplier_early_payment_demand": {
        "title": "Supplier asks for early payment",
        "body": "Your supplier wants money sooner. Protect your cash without damaging the relationship.",
        "choices": {
          "Pay now": "Pay the response fee now; supplier trust improves, but cash falls.",
          "negotiate": "Avoid immediate spending; supplier trust falls slightly.",
          "reduce order": "Switch to lean purchases; conserve cash but increase shortage risk."
        }
      },
      "spoilage_risk": {
        "title": "Stock may spoil",
        "body": "Ingredients in storage are at risk of going unused. Consider ways to reduce excess stock.",
        "choices": {
          "Discount": "Use weekday discounts and lower menu prices; may help sell stock, but lowers revenue per meal.",
          "donate": "Donate about one fifth of stock; improves popularity but records the ingredients as waste expense.",
          "hold": "Keep stock; preserve ingredients but remain exposed to spoilage."
        }
      },
      "delivery_substitute_offer": {
        "title": "Alternative delivery available",
        "body": "A substitute shipment can replenish stock but may affect food consistency.",
        "choices": {
          "Accept substitute at small saving": "Buy substitute stock; adds ingredients immediately but reviews take a small hit."
        }
      },
      "staff_absence": {
        "title": "Staff are unavailable",
        "body": "You need to cover missing staff without overloading the rest of the team.",
        "choices": {
          "Cover shifts": "Use existing staff; no immediate fee, but fatigue rises and morale falls.",
          "temp worker": "Hire temporary help; improves capacity but adds hiring and weekly wages.",
          "close early": "Close early; avoid a new fee but temporarily reduce capacity."
        }
      },
      "staff_burnout": {
        "title": "Your team is burning out",
        "body": "Repeatedly operating above capacity can reduce morale and future service capacity.",
        "choices": {
          "Rest day": "Give staff a break; fatigue decreases but capacity temporarily drops.",
          "bonus": "Pay a bonus; morale improves at a cash cost.",
          "ignore": "Do nothing extra; avoid the fee, but morale falls."
        }
      },
      "temp_staff_offer": {
        "title": "Temporary staff available",
        "body": "Extra help can increase capacity for the next few weeks, but costs more.",
        "choices": {
          "Hire temp for 3 weeks": "Hire temporary staff for up to three weeks; capacity improves but payroll rises."
        }
      },
      "training_payoff": {
        "title": "Training is paying off",
        "body": "Your earlier investment in training can help the kitchen handle busy periods.",
        "choices": {
          "Use in rush": "Use the training payoff; temporarily improve capacity without a new fee."
        }
      },
      "weekday_slump": {
        "title": "Quiet weekdays",
        "body": "Demand is weak on weekdays. Consider whether to attract customers or reduce hours.",
        "choices": {
          "Run weekday deal": "Run a weekday deal; lower prices for weekday orders and temporarily attract extra demand.",
          "cut hours": "Reduce staffing by one level if possible; saves wages but reduces capacity."
        }
      },
      "viral_local_mention": {
        "title": "Local attention",
        "body": "A local mention gives you a chance to attract more customers.",
        "choices": {
          "Lean in": "Build on the attention; popularity increases more and demand gets a temporary boost.",
          "stay steady": "Grow more cautiously; popularity increases less without the extra demand boost."
        }
      },
      "promo_success_overload": {
        "title": "The rush is straining service",
        "body": "Demand is putting pressure on kitchen capacity. More orders are only useful if you can serve them.",
        "choices": {
          "Limit orders": "Stop the promotion; reduce demand pressure but give up promotional benefits.",
          "add staff": "Hire temporary staff; improve capacity but add hiring and weekly wages.",
          "push on": "Keep serving at the current pace; no new fee, but reviews take a hit."
        }
      },
      "discount_regret": {
        "title": "Discounts are hurting margins",
        "body": "Customers may expect deals. More orders can mean less profit per order.",
        "choices": {
          "End deal": "Stop the promotion; avoid future weekday discounts but lose promotional demand benefits.",
          "keep": "Keep the discount arrangement; no immediate fee, but current discount exposure continues.",
          "swap to loyalty": "Switch to loyalty stamps; remove the weekday discount and aim to build repeat demand."
        }
      },
      "catering_booking_offer": {
        "title": "Catering opportunity",
        "body": "A future group order offers revenue and a deposit, but requires stock and kitchen time.",
        "choices": {
          "Accept": "Accept the full catering order; collect a deposit now, reserve kitchen capacity next month and risk a refund if unprepared.",
          "negotiate smaller": "Accept a smaller order; collect a smaller deposit and reserve less capacity.",
          "decline": "Decline; preserve capacity but give up the booking revenue."
        }
      },
      "group_booking_walkin": {
        "title": "A group wants to dine now",
        "body": "A group offers extra sales, but accepting may use stock and disrupt regular service.",
        "choices": {
          "Accept group": "Serve up to 20 meals from available unreserved stock; earn sales but use ingredients and temporarily reduce capacity.",
          "decline": "Decline; preserve stock and capacity but forgo the group sales."
        }
      },
      "rival_promo": {
        "title": "A rival is competing on price",
        "body": "A competitor is attracting customers. Consider price changes or differentiation.",
        "choices": {
          "Match": "Cut menu prices by up to five percentage points; may attract customers but reduces earnings per meal.",
          "ignore": "Avoid a price cut; popularity falls.",
          "differentiate": "Differentiate rather than cut prices; popularity improves without changing menu prices."
        }
      },
      "rival_copies_offering": {
        "title": "A rival copies your offer",
        "body": "Another restaurant is competing for the same customers. Decide whether to respond.",
        "choices": {
          "Respond": "Respond to the competing offer; popularity improves without an upfront fee.",
          "hold": "Keep your current approach; popularity falls."
        }
      },
      "price_complaint": {
        "title": "Customers question your prices",
        "body": "Higher prices can improve earnings per meal, but customers may feel the value is worse.",
        "choices": {
          "Hold": "Keep prices unchanged; avoid sacrificing margin but reviews take a small hit.",
          "roll back": "Reset menu prices to baseline; may improve demand but can reduce earnings per order.",
          "explain value": "Explain the value to customers; reviews improve slightly without a price change."
        }
      },
      "cost_rise_notice": {
        "title": "Food costs are rising",
        "body": "Your margin is under pressure. Decide whether to raise prices, change portions or absorb the cost.",
        "choices": {
          "Raise prices": "Increase prices by up to five percentage points; protects earnings per meal but may reduce demand.",
          "shrink portions": "Reduce ingredient cost through smaller portions; reviews take a hit.",
          "absorb": "Keep prices and portions; ingredient costs rise, reducing margin."
        }
      },
      "review_blowup": {
        "title": "Customer feedback is negative",
        "body": "A poor experience can damage your reputation. Decide how to respond.",
        "choices": {
          "Respond": "Respond to the feedback; reviews improve slightly without an upfront fee.",
          "compensate": "Pay compensation; improves reviews more at an immediate cash cost.",
          "ignore": "Ignore the feedback; no immediate fee but popularity falls."
        }
      },
      "loyal_regulars_feedback": {
        "title": "Regular customers speak up",
        "body": "Satisfied customers can help build awareness or repeat visits.",
        "choices": {
          "Ask for a referral": "Ask customers to spread the word; popularity increases more without an upfront fee.",
          "thank only": "Thank the customers; popularity increases slightly."
        }
      },
      "holiday_party_rush": {
        "title": "Holiday party rush",
        "body": "The holiday period brings more potential customers, along with pressure on capacity.",
        "choices": {
          "Take bookings": "Accept more holiday demand; temporarily attracts more customers, which may strain capacity.",
          "cap at capacity": "Focus on managing capacity; temporarily improve throughput rather than stimulate extra demand."
        }
      },
      "january_cash_squeeze": {
        "title": "January cash pressure",
        "body": "Sales are slowing while expenses continue. Decide how to protect available cash.",
        "choices": {
          "Cut hours": "Reduce staffing one level if possible; save wages but reduce capacity.",
          "negotiate": "Negotiate without paying a new fee; supplier trust falls slightly.",
          "use reserve": "Release the cash reserve; more cash becomes spendable but there is less protection against shocks."
        }
      },
      "stock_clearance_choice": {
        "title": "Excess stock after the holidays",
        "body": "Lower demand may leave ingredients unused. Decide how to manage the surplus.",
        "choices": {
          "Special menu": "Run a discounted special; may help move stock but lowers revenue per meal.",
          "donate": "Donate about one fifth of stock; popularity improves but ingredients become waste expense.",
          "hold": "Keep existing stock; preserve it but remain exposed to spoilage."
        }
      },
      "hire_cost_regret": {
        "title": "Temporary staffing costs linger",
        "body": "Extra staff may no longer be needed as demand slows. Review the payroll commitment.",
        "choices": {
          "End temp": "End temporary staffing; stop future temporary wages and lose the extra capacity.",
          "keep": "Keep the current temporary arrangement; preserve its capacity while payroll continues.",
          "retrain": "Reduce fatigue through retraining; no new fee in this event, temporary staffing remains."
        }
      },
      "weekly_cost_check": {
        "title": "Weekly purchasing check",
        "body": "Review the next stock order. This is a routine check, not a new supplier failure.",
        "choices": {
          "Keep purchasing": "Keep the current purchasing plan; no immediate change.",
          "Move to lean purchasing": "Target 85% of expected base demand before extra booking stock; save cash but risk shortages.",
          "Move to standard purchasing": "Target 105% of expected base demand before extra booking stock; more buffer than lean purchasing."
        }
      },
      "service_check": {
        "title": "Service planning check",
        "body": "Review staffing. This is a routine check, not a new staff absence.",
        "choices": {
          "Keep staffing": "Keep the current staffing level; no immediate change.",
          "Add hours": "Increase staffing one level if possible; higher capacity and weekly wages.",
          "Reduce hours": "Reduce staffing one level if possible; lower wages and capacity."
        }
      }
    },
    "openingChoices": {
      "pri_underpriced": {
        "Raise best-seller price": "Raise the modeled overall price by up to five percentage points and improve blended margin; higher prices may reduce demand.",
        "Keep price": "Keep the current menu price and blended cost; margin remains under pressure.",
        "Reduce portion": "Lower ingredient cost slightly; reviews take a small hit."
      },
      "exp_inconsistent": {
        "Retrain staff": "Pay for training now; quality and capacity benefits start next month.",
        "Replace dish": "Use one available unreserved serving as a replacement if possible; reviews improve slightly.",
        "Apologize": "Improve reviews slightly without an upfront cash fee; training is still needed for lasting quality improvement."
      },
      "exp_slow_service": {
        "Adjust staffing": "Increase staffing one level if possible; improves capacity but raises weekly wages.",
        "Simplify menu": "Temporarily boost capacity; reviews take a small hit.",
        "Apologize": "Improve reviews slightly without an upfront fee; underlying capacity stays the same."
      },
      "exp_low_repeat": {
        "Start loyalty stamps": "Switch to loyalty stamps and temporarily boost demand; popularity improves.",
        "Ask for a referral": "Increase popularity without an immediate fee.",
        "Keep current plan": "Keep the current strategy; no direct change, so the underlying repeat-customer issue remains."
      }
    }
  };

  // dist/src/time.js
  var months = ["oct", "nov", "dec", "jan"];
  var vols = ["steady", "variable", "unpredictable"];
  function currentDay(s) {
    return (s.week - 1) * 7 + s.day;
  }

  // dist/src/rng.js
  var hash = (x) => {
    let h = 2166136261;
    for (const c of x)
      h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    return h >>> 0;
  };
  function draw(s, key) {
    const i = I(s);
    let t = hash(`${s.seed}:${key}`) + Math.imul((i.streams[key] ?? 0) + 1, 1831565813) | 0;
    i.streams[key] = (i.streams[key] ?? 0) + 1;
    s.rngCursor++;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }

  // dist/src/player-content.js
  var briefs = playerGuidance.briefings;
  var cards = playerGuidance.cards;
  var openings = playerGuidance.openingChoices;
  var briefing = (id) => briefs[id];
  var eventCopy = (id) => cards[id];
  function tradeoff(s, templateId, label, isOpening, id) {
    if (templateId === "strategic_dilemma")
      return strategicTradeoff(s, id);
    if (id === "hold")
      return "Keep the current plan. No direct change or new fee from this response; existing risks and costs remain.";
    return (isOpening ? openings[s.setup.situationId]?.[label] : void 0) ?? cards[templateId]?.choices[label] ?? "Keep operating under the current plan.";
  }
  var goalHelp = { cash_stability: "Keep cash at or above $2,000 throughout the season and avoid negative month-end balances.", service_quality: "Aim for average waits of 15 minutes or less and reviews at least 0.3 stars above the start (adjusted for already-high starting ratings).", controlled_growth: "Gain at least 15 popularity points while keeping average workload at or below 105% of capacity.", reduce_waste: "Keep waste at or below 6% of purchased and starting stock; avoid losing more than 0.1 review stars.", better_reviews: "Improve reviews by at least 0.5 stars over the season (adjusted for already-high starting ratings)." };
  var constraintHelp = { cash: "Watch available cash before spending. This selection is a focus, not an extra hard spending rule.", kitchen_capacity: "Watch demand versus the number of meals the kitchen can prepare.", staff: "Watch morale, wages and available staffing.", supplier_reliability: "Watch delivery risk and whether you have enough ingredients.", customer_awareness: "Watch popularity and demand; good reviews alone may not bring enough customers." };
  var volatilityHelp = { steady: "Smaller demand swings and fewer surprise decisions.", variable: "Moderate demand swings and more surprise decisions.", unpredictable: "Larger demand swings and more surprise decisions; forecasts are less reliable." };
  var glossary = { cash: "Money available in the bank. Buying stock reduces cash immediately, even before the stock becomes an expense.", profitMonth: "Sales earned this month minus expenses recognized this month. Profit is not the same as cash.", profitSeason: "Total recognized profit across the campaign.", stockServings: "Ingredients on hand expressed as meals you can prepare. Some may be reserved for catering.", staffMorale: "How the staff are coping, from 0 to 100. Overloading the team can lower morale.", supplierTrust: "Supplier relationship indicator, from 0 to 100. Delivery risk also depends on the scenario, volatility and backup supply.", popularity: "How well known your restaurant is, from 0 to 100. Higher popularity generally raises demand.", reviews: "Customer rating from 1 to 5 stars, affected by waiting, stock shortages, quality and price fairness.", avgWaitMinutes: "Average modeled customer wait across the season so far, not just the latest week.", wastePct: "Cumulative discarded or spoiled stock as a percentage of starting stock and purchases.", utilization: "Expected customer workload divided by service capacity. Above 100% means demand exceeds capacity; busy days can exceed capacity even when the weekly average looks safe.", cashReserve: "Cash you set aside from discretionary purchases. It is not a separate expense and does not prevent mandatory wages or rent." };
  function context(s, id) {
    const m = s.metrics, i = s.internal, p = s.plan;
    const base = `Cash $${m.cash.toLocaleString("en-US")}; reviews ${m.reviews.toFixed(1)}/5.`;
    let specific = "";
    if (/supplier|delivery/.test(id))
      specific = `Supplier trust ${m.supplierTrust}/100; ${m.stockServings} servings in stock; backup ${i.backup ? "active" : "not active"}.`;
    else if (/spoilage|stock|cost_check/.test(id))
      specific = `${m.stockServings} servings in stock; cumulative waste ${m.wastePct}%.`;
    else if (/staff|service|overload|rush|training/.test(id))
      specific = `Staffing ${p?.staffingHours ?? 3}/5; morale ${m.staffMorale}/100; season-average wait ${m.avgWaitMinutes} min.`;
    else if (/price|cost|discount|rival/.test(id))
      specific = `Current menu price adjustment ${p?.priceAdjustPct ?? 0}%; popularity ${Math.round(m.popularity)}/100.`;
    else if (/catering|booking/.test(id))
      specific = `${m.stockServings} servings in stock; staffing ${p?.staffingHours ?? 3}/5; ${s.commitments.filter((c) => c.status === "open").length} open commitments.`;
    else if (/cash/.test(id))
      specific = `Cash reserve $${p?.cashReserve ?? 0}; spendable cash $${Math.max(0, m.cash - (p?.cashReserve ?? 0))}.`;
    else
      specific = `Popularity ${Math.round(m.popularity)}/100; season-average wait ${m.avgWaitMinutes} min.`;
    return `${specific} ${base}`;
  }
  var planningHelp = { purchasing: { lean: `Buy toward ${b.cover[0] * 100}% of expected base weekly demand. Less cash tied up; greater shortage risk.`, standard: `Buy toward ${b.cover[1] * 100}% of expected base weekly demand. Small buffer; a rush can still exceed stock.`, stock_up: `Buy toward ${b.cover[2] * 100}% of expected base weekly demand. More buffer; more cash tied up and spoilage risk.` }, staffingHours: "Higher levels increase kitchen capacity and weekly wages. Peak-day capacity matters more than weekly averages.", training: `Costs $${b.trainingCost} now; capacity and quality benefits begin in a later month.`, backupSupplier: `Reduces delivery delay risk, costs $${b.backupFee} per month and raises ingredient unit cost by ${Math.round((b.backupCostMultiplier - 1) * 100)}%. Once arranged, it stays active.`, priceAdjustPct: "Changes the base menu price. Higher prices may reduce demand and reviews; lower prices reduce sales earned per meal.", promotion: { none: "No paid promotion.", weekday_deal: "Attract weekday demand but discount weekday orders by 10%.", loyalty_stamp: "Build demand gradually during the month.", local_ads: "Increase demand and awareness; make sure kitchen capacity and stock can keep up." }, promotionBudget: "Spent upfront for a selected promotion. Demand lift reaches its modeled maximum at $1,000; higher spend does not increase the lift.", cashReserve: glossary.cashReserve };

  // dist/src/state.js
  var goals = ["cash_stability", "service_quality", "controlled_growth", "reduce_waste", "better_reviews"];
  var constraints = ["cash", "kitchen_capacity", "staff", "supplier_reliability", "customer_awareness"];
  var skins = ["food_truck", "small_restaurant", "large_restaurant"];
  var copy = (x) => JSON.parse(JSON.stringify(x));
  var ok = (value) => ({ ok: true, value });
  var err = (code, message) => ({ ok: false, error: { code, message } });
  var wrong = () => err("WRONG_PHASE", "Action unavailable in this phase");
  var clamp = (x, a = 0, z = 100) => Math.max(a, Math.min(z, x));
  var I = (s) => s.internal;
  var options = (a) => a.map((id) => ({ id, label: id.replaceAll("_", " ") }));
  var catalog = { contractVersion: "1.0.0", situations: situations.map(({ id, challenge, title, summary, keywords, startingHighlights }) => ({ id, challenge, title: briefing(id).title, summary: briefing(id).body, keywords, startingHighlights: [briefing(id).startingCondition, briefing(id).mission] })), challenges: options([...new Set(situations.map((x) => x.challenge))]).map((x) => ({ ...x, keywords: x.label.split(" ") })), goals: options(goals).map((x) => ({ ...x, help: goalHelp[x.id] })), constraints: options(constraints).map((x) => ({ ...x, help: constraintHelp[x.id] })), volatilities: options(vols).map((x) => ({ ...x, help: volatilityHelp[x.id] })), scoringWeights: b.scoreWeights };
  function create(setup) {
    if (!setup || setup.contractVersion !== "1.0.0" || !situations.some((x) => x.id === setup.situationId && x.challenge === setup.challenge) || !vols.includes(setup.volatility) || !goals.includes(setup.goal) || !constraints.includes(setup.constraint) || !skins.includes(setup.skin) || typeof setup.cuisineLabel !== "string" || setup.seed !== void 0 && (!Number.isInteger(setup.seed) || setup.seed < 0 || setup.seed > 4294967295))
      return err("INVALID_SETUP", "Invalid scenario");
    const seed = setup.seed ?? hash(JSON.stringify([setup.contractVersion, setup.situationId, setup.challenge, setup.goal, setup.constraint, setup.volatility]));
    const m = { cash: b.cash, popularity: 50, reviews: 4, profitMonth: 0, profitSeason: 0, stockServings: 0, staffMorale: 70, supplierTrust: 70, avgWaitMinutes: 0, wastePct: 0 };
    const id = setup.situationId;
    if (id === "sup_unreliable")
      m.supplierTrust = 45;
    if (id === "sup_spoilage") {
      m.cash -= 2500;
      m.stockServings = 714;
    }
    if (id === "pro_discount_habit")
      m.popularity = 60;
    if (id === "pro_unknown") {
      m.popularity = 25;
      m.reviews = 4.5;
    }
    if (id === "sta_turnover")
      m.staffMorale = 40;
    if (id === "pri_sensitive")
      m.reviews = 4.2;
    if (id === "exp_slow_service")
      m.reviews = 3.7;
    const internal = { start: copy(m), monthStart: copy(m), queue: 0, fatigue: 0, training: false, count: 0, days: 0, waits: 0, waste: 0, bought: 0, used: 0, initialStock: m.stockServings, shock: 0, crisis: false, minCash: m.cash, util: 0, streams: {}, seen: [], backup: false, costFactor: id === "pri_cost_rise" ? 0.39 : id === "pri_underpriced" ? 0.35 + 0.3 * 0.65 * 0.55 : b.cost, capacityFactor: id === "sta_peak_slow" ? 0.9 : id === "exp_slow_service" ? 0.95 : 1, demandFactor: 1, wageFactor: id === "sta_turnover" ? 1.05 : 1, quality: id === "exp_inconsistent" ? 0.12 : 0, weekWait: 0, weekStockouts: 0, weekUtil: 0, monthEvents: 0, remainder: 0, delay: false, tempUntil: 0, fixedPrice: false, discount: id === "pro_discount_habit", inventoryValue: id === "sup_spoilage" ? 3500 : 0, trainingMonth: -1, arrivalHistory: [], demandHistory: [], weeklyUtil: [], weeklyReviews: [m.reviews], capacityUntil: 0, capacityBoost: 0, promoUntil: 0, adjustmentUsed: [], eventTimes: {}, positiveEvents: 0, eventCount: 0, eventOccurrences: {}, cateringReserved: 0, deliveredWeek: false };
    return ok({ contractVersion: "1.0.0", campaignId: `c_${seed.toString(16)}`, runNumber: 1, setup: copy(setup), seed, rngCursor: 0, month: "oct", week: 1, day: 1, phase: "forecast", metrics: m, commitments: [], ledger: [], decisionHistory: [], availableAdjustments: [], monthReviews: [], internal });
  }

  // dist/src/ledger.js
  function ledger(s, kind, cash, profit, cause) {
    cash = Math.round(cash) || 0;
    profit = Math.round(profit) || 0;
    s.ledger.push({ id: `l${s.ledger.length + 1}`, month: s.month, week: s.week, day: s.day, kind, cashDelta: cash, profitDelta: profit, cause });
    s.metrics.cash += cash;
    s.metrics.profitMonth += profit;
    s.metrics.profitSeason += profit;
    I(s).minCash = Math.min(I(s).minCash, s.metrics.cash);
  }
  var spend = (s) => Math.max(0, s.metrics.cash - (s.plan?.cashReserve ?? 0));

  // dist/src/strategic-rules.js
  var mode = (s) => I(s).strategic?.mode === "scenario";
  var opt = (label, detail, cost2, days, fee, kind) => ({ label, detail, cost: cost2, days, fee, kind });
  var dilemmas = {
    supply_inventory: { title: "The eight-week supplier offer", body: "A wholesaler offers lower prices if you reserve a weekly allocation. December is approaching, but demand may slow before the agreement ends.", options: [opt("Reserve bulk allocation", "18% lower ingredient unit cost; target at least 480 servings each week, subject to available cash. Pay $120 each active week even if you buy less. Excess stock can spoil.", 0, 56, 120, "supplier_contract"), opt("Arrange flexible sourcing", "Pay $250 now; activate backup supply permanently. Existing backup costs apply: $250 in subsequent months and 4% higher ingredient unit cost.", 250, 112, 0, "supplier_contract"), opt("Split orders between suppliers", "6% lower unit cost and 30% lower delivery delay risk for four weeks; $80 weekly coordination fee.", 0, 28, 80, "supplier_contract")] },
    staffing_capacity: { title: "Your experienced chef has another offer", body: "With peak season approaching, choose how to protect kitchen capacity without committing too much payroll.", options: [opt("Match the salary offer", "Increase morale by 15 and improve capacity by 8%; base wages rise 12% for the rest of the season.", 0, 112, 0, "hiring"), opt("Offer a retention bonus", "Pay $100 per active week for six weeks; morale rises by 7 and capacity by 4% during the agreement.", 0, 42, 100, "hiring"), opt("Recruit a replacement", "Pay $300 now; capacity drops 15% for the first two weeks, then base wages fall 5% and capacity returns to normal.", 300, 112, 0, "hiring")] },
    promotion_demand: { title: "The influencer campaign", body: "A local creator offers a campaign before December. More orders are valuable only if your kitchen and stock can handle them.", options: [opt("Book full campaign", "Pay $850 now; gain 8 popularity points and 18% extra demand for 28 days. Extra arrivals can exceed planned stock and capacity.", 850, 28, 0, "promotion"), opt("Target quieter weekdays", "Pay $400 now; gain 3 popularity points and 25% extra demand on Monday\u2013Thursday for 28 days. Smaller reach, less weekend pressure.", 400, 28, 0, "promotion"), opt("Invest in a referral campaign", "Pay $550 now; gain 2 popularity points now and 2 each active week for six weeks. Demand grows through popularity, not an immediate extra surge.", 550, 42, 0, "promotion")] },
    pricing_profit: { title: "The competitor price war", body: "A nearby restaurant is advertising lower prices. Baseline regular demand falls 10% for four weeks; the response lifts below are applied on top of that pressure.", options: [opt("Offer a broad price match", "For four weeks, regular-order prices fall 8%, with 12% extra demand. The lower price stacks with existing weekday discounts.", 0, 28, 0, "promotion"), opt("Differentiate the menu", "Pay $650 now; gain 4 popularity points and 5% extra demand for six weeks. No price discount; investment may not pay back.", 650, 42, 0, "promotion"), opt("Offer a weekday value menu", "Pay $200 now; weekday regular-order prices fall 6%, and weekday demand increases 16% for four weeks. Weekend prices are unchanged.", 200, 28, 0, "promotion")] },
    experience_reputation: { title: "A service improvement crossroads", body: "You can invest in speed, simplify the menu, or retain a broader menu with more attention to quality. Each route costs something.", options: [opt("Redesign kitchen workflow", "Pay $750 now. Capacity falls 10% for seven days during implementation, then rises 14% for the rest of the season.", 750, 112, 0, "hiring"), opt("Simplify the menu", "For six weeks, capacity rises 12% and ingredient unit cost falls 3%, but demand falls 8% and rating immediately falls 0.1 stars.", 0, 42, 0, "promotion"), opt("Invest in service coaching", "Pay $450 now; after seven days, weekly satisfaction gains 0.25 stars for six weeks total. No capacity increase, so queues remain a risk.", 450, 42, 0, "hiring")] }
  };
  function activeChoice(s, day = I(s).days) {
    const e = I(s).strategic?.effect;
    return e && day >= e.start && day < e.end ? e.choice : "";
  }
  var elapsed = (s) => I(s).days - (I(s).strategic?.effect?.start ?? 0);
  var capacityMultiplier = (s) => {
    switch (activeChoice(s)) {
      case "staffing_capacity:0":
        return 1.08;
      case "staffing_capacity:1":
        return 1.04;
      case "staffing_capacity:2":
        return elapsed(s) < 14 ? 0.85 : 1;
      case "experience_reputation:0":
        return elapsed(s) < 7 ? 0.9 : 1.14;
      case "experience_reputation:1":
        return 1.12;
      default:
        return 1;
    }
  };
  var wageMultiplier = (s) => activeChoice(s, Math.max(0, I(s).days - 1)) === "staffing_capacity:0" ? 1.12 : activeChoice(s, Math.max(0, I(s).days - 1)) === "staffing_capacity:2" && elapsed(s) > 14 ? 0.95 : 1;
  var ingredientMultiplier = (s) => ({ "supply_inventory:0": 0.82, "supply_inventory:2": 0.94, "experience_reputation:1": 0.97 })[activeChoice(s)] ?? 1;
  var delayMultiplier = (s) => activeChoice(s) === "supply_inventory:2" ? 0.7 : 1;
  var minimumStock = (s) => activeChoice(s) === "supply_inventory:0" ? 480 : 0;
  var campaignDemandMultiplier = (s) => {
    switch (activeChoice(s)) {
      case "promotion_demand:0":
        return 1.18;
      case "promotion_demand:1":
        return s.day <= 4 ? 1.25 : 1;
      case "pricing_profit:0":
        return 1.12;
      case "pricing_profit:1":
        return 1.05;
      case "pricing_profit:2":
        return s.day <= 4 ? 1.16 : 1;
      case "experience_reputation:1":
        return 0.92;
      default:
        return 1;
    }
  };
  var demandMultiplier = (s) => campaignDemandMultiplier(s) * (mode(s) && s.setup.challenge === "pricing_profit" && I(s).days >= 35 && I(s).days < 63 ? 0.9 : 1) * (mode(s) && s.setup.situationId === "exp_low_repeat" ? 1 + (I(s).strategic.repeatIndex - 35) * 4e-3 : 1);
  var priceMultiplier = (s) => activeChoice(s, Math.max(0, I(s).days - 1)) === "pricing_profit:0" ? 0.92 : activeChoice(s, Math.max(0, I(s).days - 1)) === "pricing_profit:2" && s.day <= 4 ? 0.94 : 1;
  var satisfactionBonus = (s) => activeChoice(s, Math.max(0, I(s).days - 1)) === "experience_reputation:2" && elapsed(s) > 7 ? 0.25 : 0;
  function weeklyFee(s) {
    const choice = activeChoice(s, Math.max(0, I(s).days - 1));
    return choice ? dilemmas[s.setup.challenge].options[Number(choice.split(":")[1])].fee : 0;
  }
  function strategicWeek(s) {
    const i = I(s), x = i.strategic;
    if (!x)
      return;
    const fee = weeklyFee(s);
    if (fee)
      ledger(s, "other", -fee, -fee, "Strategic agreement weekly fee");
    if (activeChoice(s, i.days - 1) === "promotion_demand:2")
      s.metrics.popularity = clamp(s.metrics.popularity + 2);
    const loyalty = s.plan?.promotion === "loyalty_stamp" && s.plan.promotionBudget > 0;
    if (loyalty)
      x.loyaltyWeeks++;
    if (s.setup.situationId === "exp_low_repeat") {
      const service = i.weekWait / 7 <= 15 && i.weekStockouts <= 1 && s.metrics.reviews >= 4.2 ? 2 : -2;
      x.repeatIndex = clamp(x.repeatIndex + service + (loyalty ? 2 : 0) - (s.plan.priceAdjustPct > 8 ? 1 : 0));
    }
  }
  function strategicCard(s) {
    const i = I(s);
    if (!mode(s) || s.month !== "nov" || i.days !== 35 || i.seen.includes("strategic_dilemma"))
      return false;
    const d = dilemmas[s.setup.challenge];
    s.pendingDecision = { eventId: `e${i.days}_strategic_dilemma`, templateId: "strategic_dilemma", title: d.title, body: d.body, whyNow: `Peak season approaches. Cash $${s.metrics.cash}; stock ${s.metrics.stockServings} servings; staff morale ${s.metrics.staffMorale}/100; current rating ${s.metrics.reviews}.`, urgency: "important", choices: [...d.options.map((o, k) => ({ id: `choice_${k}`, label: o.label, detail: o.detail, hints: [`Upfront cost: $${o.cost}`, `Weekly agreement fee: $${o.fee}`], enabled: o.cost <= spend(s) && !(s.setup.challenge === "supply_inventory" && k === 1 && i.backup), ...o.cost > spend(s) ? { disabledReason: "Not enough spendable cash" } : s.setup.challenge === "supply_inventory" && k === 1 && i.backup ? { disabledReason: "Backup supply already active" } : {} })), { id: "hold", label: "Keep current plan", detail: strategicTradeoff(s, "hold"), hints: ["No immediate charge"], enabled: true }] };
    i.seen.push("strategic_dilemma");
    i.eventTimes.strategic_dilemma = i.days;
    i.eventOccurrences.strategic_dilemma = 1;
    i.eventCount++;
    i.monthEvents++;
    s.availableAdjustments = [];
    s.phase = "awaiting_choice";
    return true;
  }
  function strategicTradeoff(s, id) {
    return id === "hold" ? s.setup.challenge === "staffing_capacity" ? "Your chef leaves: morale falls 8 points and capacity falls 10% for two weeks; no new expense." : s.setup.challenge === "pricing_profit" ? "Keep your prices and avoid new expenditure; competitor pressure lowers regular demand by 10% for four weeks." : "Avoid new spending or commitments; the existing business challenge remains." : dilemmas[s.setup.challenge].options[Number(id.replace("choice_", ""))]?.detail ?? "";
  }
  function resolveStrategic(s, eventId, choiceId) {
    if (s.phase !== "awaiting_choice" || !mode(s))
      return wrong();
    const d = s.pendingDecision;
    if (!d || d.eventId !== eventId || d.templateId !== "strategic_dilemma" || !d.choices.some((c) => c.id === choiceId && c.enabled))
      return err("UNKNOWN_CHOICE", "Invalid strategic choice");
    const next = copy(s), i = I(next), m = next.metrics, k = Number(choiceId.replace("choice_", "")), o = dilemmas[s.setup.challenge].options[k];
    if (choiceId !== "hold") {
      if (!o || o.cost > spend(next))
        return err("UNKNOWN_CHOICE", "Insufficient cash");
      if (o.cost)
        ledger(next, "event", -o.cost, -o.cost, o.label);
      const choice = `${s.setup.challenge}:${k}`;
      i.strategic.effect = { choice, start: i.days, end: Math.min(112, i.days + o.days) };
      if (choice === "supply_inventory:1")
        i.backup = true;
      if (choice === "staffing_capacity:0")
        m.staffMorale = clamp(m.staffMorale + 15);
      if (choice === "staffing_capacity:1")
        m.staffMorale = clamp(m.staffMorale + 7);
      if (choice === "promotion_demand:0")
        m.popularity = clamp(m.popularity + 8);
      if (choice === "promotion_demand:1")
        m.popularity = clamp(m.popularity + 3);
      if (choice === "promotion_demand:2")
        m.popularity = clamp(m.popularity + 2);
      if (choice === "pricing_profit:1")
        m.popularity = clamp(m.popularity + 4);
      if (choice === "experience_reputation:1")
        m.reviews = Math.max(1, Math.round((m.reviews - 0.1) * 10) / 10);
      const end = i.strategic.effect.end;
      next.commitments.push({ id: `strategy_${i.days}`, kind: o.kind, title: o.label, dueMonth: months[Math.floor((end - 1) / 28)], dueWeek: Math.floor((end - 1) % 28 / 7) + 1, cashImpact: o.fee ? -o.fee * Math.ceil((end - i.days) / 7) : 0, capacityImpactPct: 0, status: "open" });
    }
    if (choiceId === "hold" && s.setup.challenge === "staffing_capacity") {
      m.staffMorale = clamp(m.staffMorale - 8);
      i.capacityBoost = -0.1;
      i.capacityUntil = i.days + 14;
    }
    const label = d.choices.find((c) => c.id === choiceId).label;
    ledger(next, "event", 0, 0, `Decision: ${label}`);
    next.ledger.at(-1).sourceId = eventId;
    next.decisionHistory.push({ eventId, templateId: d.templateId, month: next.month, week: next.week, choiceId, choiceLabel: label, resultSummary: `${strategicTradeoff(s, choiceId)} Actual cash change $${m.cash - s.metrics.cash}. Future results depend on demand, stock and later plans.` });
    delete next.pendingDecision;
    next.phase = "running";
    return ok(next);
  }
  function strategicCommitment(s) {
    const e = I(s).strategic?.effect;
    if (!e)
      return null;
    const o = dilemmas[s.setup.challenge].options[Number(e.choice.split(":")[1])];
    return { choice: o.label, detail: o.detail, daysRemaining: Math.max(0, e.end - I(s).days), weeklyFee: activeChoice(s) ? o.fee : 0 };
  }

  // dist/src/reputation.js
  function activeTraining(s) {
    return I(s).training && months.indexOf(s.month) > I(s).trainingMonth;
  }
  function revChange(s, x) {
    s.metrics.reviews = Math.round(clamp(s.metrics.reviews + x, 1, 5) * 10) / 10;
  }
  function popChange(s, x) {
    s.metrics.popularity = clamp(s.metrics.popularity + x);
  }
  function updateWeeklyReputation(s) {
    const i = I(s), m = s.metrics, p = s.plan;
    const satisfaction = b.satisfactionBase + satisfactionBonus(s) - b.waitPenalty * Math.max(0, i.weekWait / 7 - b.goalThresholds.wait) - b.stockoutPenalty * i.weekStockouts / 7 - b.qualityPenalty * (activeTraining(s) ? 0 : i.quality) + (activeTraining(s) ? b.trainingReviewBonus : 0) - b.highPricePenalty * Math.max(0, p.priceAdjustPct - b.fairPriceThreshold) + b.discountFairness * Math.max(0, -p.priceAdjustPct);
    m.reviews = Math.round(clamp(m.reviews + b.reviewSmoothing * (satisfaction - m.reviews), 1, 5) * 10) / 10;
    ledger(s, "event", 0, 0, `Weekly service: wait ${Math.round(i.weekWait / 7)} minutes, stockouts ${i.weekStockouts} days, reviews ${m.reviews}`);
    i.weeklyReviews.push(m.reviews);
    i.weeklyUtil.push(i.weekUtil / 7);
    m.popularity = clamp(m.popularity + (p.promotion === "none" ? 0 : b.promoWeeklyPopularity * Math.min(1, p.promotionBudget / b.promoFullBudget)) + b.popularityReviewFactor * (m.reviews - b.popularityReviewNeutral) / b.popularityReviewScale - (s.setup.situationId === "exp_low_repeat" ? 2 * b.popularityDecay : b.popularityDecay));
    m.staffMorale = clamp(m.staffMorale + (i.weekUtil / 7 > b.utilisationThreshold ? -b.moralePenalty : p.staffingHours >= 4 && i.weekUtil / 7 < b.moraleBonusUtilisation ? b.moraleBonus : 0));
    m.supplierTrust = clamp(m.supplierTrust + (i.delay ? 0 : b.trustGain));
    i.fatigue = clamp(i.fatigue + (i.weekUtil / 7 > b.utilisationThreshold ? b.fatigueChange : -b.fatigueChange), 0, 1);
  }

  // dist/src/inventory.js
  var cost = (s) => b.ticket * I(s).costFactor * (I(s).backup ? b.backupCostMultiplier : 1) * ingredientMultiplier(s);
  function buy(s, n, cause = "Stock purchase", budget = spend(s)) {
    const i = I(s);
    const limit = Math.min(spend(s), budget), unitCost = cost(s);
    n = Math.max(0, Math.min(Math.round(n), Math.floor((limit + 0.5) / unitCost)));
    while (n > 0 && Math.round(n * unitCost) > limit)
      n--;
    const amount = Math.round(n * unitCost);
    s.metrics.stockServings += n;
    i.bought += n;
    i.inventoryValue += amount;
    ledger(s, "ingredients_bought", -amount, 0, cause);
    return amount;
  }
  function consume(s, n, waste = false, cause = waste ? "Spoilage" : "Ingredients served") {
    const i = I(s);
    n = Math.min(s.metrics.stockServings, Math.max(0, Math.round(n)));
    const amount = s.metrics.stockServings ? Math.round(i.inventoryValue * n / s.metrics.stockServings) : 0;
    i.inventoryValue -= amount;
    s.metrics.stockServings -= n;
    if (waste)
      i.waste += n;
    else
      i.used += n;
    ledger(s, waste ? "waste" : "ingredients_used", 0, -amount, cause);
  }

  // dist/src/events/templates.js
  var positiveIds = ["backup_supplier_offer", "delivery_substitute_offer", "temp_staff_offer", "training_payoff", "viral_local_mention", "catering_booking_offer", "group_booking_walkin", "loyal_regulars_feedback"];
  function goalRelevant(s, id) {
    if (mode(s))
      return { supply_inventory: /supplier|stock|spoilage|delivery/, staffing_capacity: /staff|training|overload|service/, promotion_demand: /promo|viral|rival|booking|weekday/, pricing_profit: /price|cost|discount|rival/, experience_reputation: /review|regulars|training|service/ }[s.setup.challenge].test(id);
    return { cash_stability: /supplier|price|cost|cash|discount/, service_quality: /staff|training|overload|review/, controlled_growth: /promo|viral|rival|booking/, reduce_waste: /spoilage|stock|supplier/, better_reviews: /review|regulars|training|quality/ }[s.setup.goal].test(id);
  }

  // dist/src/demand.js
  function demand(s) {
    const p = s.plan, i = I(s);
    return b.demand * b.season[months.indexOf(s.month)][s.week - 1] * Math.pow(1 + (p?.priceAdjustPct ?? 0) / 100, s.setup.situationId === "pri_sensitive" ? -b.sensitiveElasticity : -b.priceElasticity) * (b.popularityBase + b.popularityMultiplier * s.metrics.popularity / 100) * i.demandFactor;
  }

  // dist/src/events/eligibility.js
  function eligible(s, id) {
    const i = I(s), m = s.metrics, p = s.plan, avg = i.weekUtil / Math.max(1, s.day), last = i.weeklyReviews.at(-3) ?? i.start.reviews;
    return !!{ supplier_delay_warning: ["oct", "nov", "dec"].includes(s.month) && m.supplierTrust < 65 && !i.backup, supplier_price_hike: ["nov", "dec"].includes(s.month) && !i.fixedPrice, backup_supplier_offer: i.seen.includes("supplier_delay_warning") && !i.backup, supplier_early_payment_demand: m.cash < 4e3 && (p.purchasing === "stock_up" || s.commitments.some((c) => c.status === "open" && c.kind === "supplier_contract")), spoilage_risk: m.stockServings > demand(s) * 1.3 && avg < 0.85, delivery_substitute_offer: i.delay, staff_absence: m.staffMorale < 50, staff_burnout: i.weeklyUtil.slice(-2).length === 2 && i.weeklyUtil.slice(-2).every((x) => x > 1.05), temp_staff_offer: s.month === "dec" || i.seen.includes("staff_absence") || i.seen.includes("staff_burnout"), training_payoff: i.trainingMonth === 0 && s.month === "dec", weekday_slump: s.day <= 4 && avg < 0.6, viral_local_mention: true, promo_success_overload: p.promotion !== "none" && avg > 1.1, discount_regret: i.discount || p.promotion === "weekday_deal" && p.promotionBudget > 0, catering_booking_offer: ["nov", "dec"].includes(s.month), group_booking_walkin: s.day >= 5, rival_promo: p.priceAdjustPct > 0, rival_copies_offering: p.promotion === "loyalty_stamp" || p.priceAdjustPct > 8, price_complaint: p.priceAdjustPct > 8 && m.reviews < i.monthStart.reviews, cost_rise_notice: i.costFactor > b.cost && !i.fixedPrice, review_blowup: last - m.reviews >= 0.3 - 1e-9, loyal_regulars_feedback: m.reviews >= 4.3, holiday_party_rush: s.month === "dec" && [2, 3].includes(s.week), january_cash_squeeze: s.month === "jan" && m.cash < 4e3 && s.commitments.some((c) => c.status === "open"), stock_clearance_choice: s.month === "jan" && m.stockServings > demand(s), hire_cost_regret: s.month === "jan" && i.tempUntil > i.days, weekly_cost_check: i.days >= 2, service_check: i.days >= 2 }[id];
  }

  // dist/src/events/quotes.js
  function quoteChoice(s, id, label) {
    const l = label.toLowerCase(), v = vols.indexOf(s.setup.volatility), i = I(s);
    let units = 0, charge = 0, hint = "No immediate cash cost", reason;
    if (/emergency stock/.test(l))
      units = Math.floor(b.eventCosts.emergencyStock * b.eventImpact[v] / cost(s));
    else if (id === "delivery_substitute_offer" && /accept substitute/.test(l))
      units = Math.ceil(demand({ ...s, week: Math.floor((i.days - 1) % 28 / 7) + 1 }) * b.eventCosts.substituteCover);
    else if (/sign|lock price|bonus|compensate|pay now|hire|add staff|temp worker/.test(l))
      charge = b.eventCosts.standardResponse;
    else if (/retrain staff/.test(l))
      charge = b.trainingCost;
    if (units > 0)
      charge = Math.round(units * cost(s));
    if (id === "supplier_delay_warning" && /sign/.test(l) && s.setup.situationId === "sup_single" && s.month === "oct" && !i.backup)
      reason = "Backup supplier is not available yet";
    if (/hire|add staff|temp worker/.test(l) && i.tempUntil > i.days)
      reason = "Temporary staff already active";
    if (charge > spend(s))
      reason = "Not enough spendable cash";
    if (charge)
      hint = `Costs $${charge} now`;
    const details = units > 0 ? `Adds ${units} servings to inventory.` : /hire|add staff|temp worker/.test(l) ? `Extra staffing for up to 3 weeks; $${b.tempWeeklyWages} per week.` : /sign/.test(l) ? `Backup supply reduces delivery risk; recurring monthly fee $${b.backupFee}.` : /retrain staff/.test(l) ? "Training improves capacity and quality after this month." : id === "catering_booking_offer" && /accept|negotiate/.test(l) ? `Deposit now, kitchen capacity reserved next month; balance on delivery.` : void 0;
    return { charge, units, hint, details, enabled: !reason, reason };
  }

  // dist/src/events/director.js
  function card(s) {
    const i = I(s), v = vols.indexOf(s.setup.volatility), day = currentDay(s);
    if (strategicCard(s))
      return;
    if (i.monthEvents >= v + 2)
      return;
    const situation = situations.find((x) => x.id === s.setup.situationId);
    const openingId = situation.openingTemplateId;
    const isOpening = s.month === "oct" && i.monthEvents === 0 && day === situation.openingDay;
    let id;
    if (isOpening) {
      id = openingId;
      if (id === "supplier_delay_warning" && i.backup)
        id = void 0;
      if (id === "supplier_price_hike" && i.fixedPrice)
        id = void 0;
    } else if (!(s.month === "oct" && day <= situation.openingDay) && day >= [8, 4, 2][v] && day % [10, 7, 5][v] === 0) {
      const pool = events.filter((e2) => eligible(s, e2.id) && (i.eventOccurrences[e2.id] ?? 0) < (e2.id === "supplier_delay_warning" ? 3 : 28) && (i.eventTimes[e2.id] === void 0 || i.days - i.eventTimes[e2.id] >= (["weekly_cost_check", "service_check"].includes(e2.id) ? 7 : 42)) && (!i.seen.includes(e2.id) || ["viral_local_mention", "group_booking_walkin", "supplier_delay_warning", "weekly_cost_check", "service_check"].includes(e2.id)));
      const pos = pool.filter((e2) => positiveIds.includes(e2.id)), neg = pool.filter((e2) => !positiveIds.includes(e2.id) && !["weekly_cost_check", "service_check"].includes(e2.id)), neutral = pool.filter((e2) => ["weekly_cost_check", "service_check"].includes(e2.id));
      if (!pool.length)
        return;
      const drawValue = draw(s, "events");
      const target = b.positiveShare[v];
      const choosePositive = drawValue < target;
      const preferred = choosePositive ? pos : neg;
      const chosen = preferred.length ? preferred : neutral.length ? neutral : pool;
      const frac = choosePositive ? drawValue / target : (drawValue - target) / (1 - target);
      if (chosen.length) {
        const weights = chosen.map((e2) => (e2.id === openingId ? 2 : 1) * (goalRelevant(s, e2.id) ? 1.5 : 1) * (i.seen.includes(e2.id) ? 0.5 : 1));
        let position = frac * weights.reduce((a, b2) => a + b2, 0);
        for (let k = 0; k < chosen.length; k++) {
          position -= weights[k];
          if (position <= 0 || k === chosen.length - 1) {
            id = chosen[k].id;
            break;
          }
        }
      }
    }
    if (!id)
      return;
    if (isOpening)
      draw(s, "events");
    const e = events.find((x) => x.id === id);
    if (!e)
      return;
    const labels = isOpening && situation.openingChoices.length ? situation.openingChoices : e.choices;
    const choices = labels.map((label, k) => {
      const q = quoteChoice(s, id, label);
      return { id: `choice_${k}`, label, detail: tradeoff(s, id, label, isOpening, `choice_${k}`), hints: [q.hint, ...q.details ? [q.details] : []], enabled: q.enabled, ...q.reason ? { disabledReason: q.reason } : {} };
    });
    choices.push({ id: "hold", label: "Keep current plan", detail: tradeoff(s, id, "Keep current plan", isOpening, "hold"), hints: ["No immediate cash cost"], enabled: true });
    s.availableAdjustments = [];
    s.pendingDecision = { eventId: `e${i.days}_${id}`, templateId: id, title: isOpening ? briefing(s.setup.situationId).title : eventCopy(id).title, body: isOpening ? `${situation.opening}. ${briefing(s.setup.situationId).body}` : eventCopy(id).body, whyNow: `${isOpening ? "Opening situation. " : ""}${context(s, id)}`, urgency: "important", choices };
    i.seen.push(id);
    i.eventTimes[id] = i.days;
    i.monthEvents++;
    i.eventCount++;
    i.eventOccurrences[id] = (i.eventOccurrences[id] ?? 0) + 1;
    i.positiveEvents += Number(positiveIds.includes(id));
    s.phase = "awaiting_choice";
  }

  // dist/src/capacity.js
  function dailyCapacity(s) {
    const i = I(s), p = s.plan;
    return Math.max(1, Math.floor(b.capacity / 7 * b.capacityFactors[p.staffingHours - 1] * i.capacityFactor * capacityMultiplier(s) * (1 - b.fatigueCapacityFactor * i.fatigue) * (activeTraining(s) ? b.trainingCapacityMultiplier : 1) * (i.tempUntil > i.days ? b.tempCapacityMultiplier : 1) * (i.capacityUntil > i.days ? 1 + i.capacityBoost : 1) * (1 - Math.min(0.5, s.commitments.filter((c) => c.kind === "catering_booking" && c.status === "open" && c.dueMonth === s.month && c.dueWeek === s.week).reduce((a, c) => a + c.capacityImpactPct / 100, 0)))));
  }

  // dist/src/finance.js
  function recordOrderRevenue(s, served) {
    const p = s.plan;
    ledger(s, "revenue", served * b.ticket * (1 + p.priceAdjustPct / 100) * (p.promotion === "weekday_deal" && s.day <= 4 ? 1 - b.weekdayDealDiscount : 1) * priceMultiplier(s), served * b.ticket * (1 + p.priceAdjustPct / 100) * (p.promotion === "weekday_deal" && s.day <= 4 ? 1 - b.weekdayDealDiscount : 1) * priceMultiplier(s), "Customer orders");
  }
  function chargeWeeklyCosts(s) {
    const i = I(s), p = s.plan, m = s.metrics;
    ledger(s, "wages", -b.wages * b.wageFactors[p.staffingHours - 1] * i.wageFactor * wageMultiplier(s), -b.wages * b.wageFactors[p.staffingHours - 1] * i.wageFactor * wageMultiplier(s), "Weekly wages");
    if (i.tempUntil >= i.days)
      ledger(s, "wages", -b.tempWeeklyWages, -b.tempWeeklyWages, "Temporary staff wages");
    if (s.week === 1)
      ledger(s, "rent", -b.rent, -b.rent, "Monthly rent");
    ledger(s, "other", -b.fixed / 4, -b.fixed / 4, "Other fixed costs");
    if (m.cash < 0)
      ledger(s, "other", -b.overdraftFee, -b.overdraftFee, "Overdraft fee");
  }

  // dist/src/scenes.js
  function step(s) {
    const i = I(s), m = s.metrics, p = s.plan, v = vols.indexOf(s.setup.volatility);
    if (s.day === 1) {
      const u = Math.max(1e-12, draw(s, "demand"));
      i.shock = clamp(Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * draw(s, "demand")) * b.sigma[v], -2.5 * b.sigma[v], 2.5 * b.sigma[v]);
      i.delay = draw(s, "supplier") < (s.setup.situationId === "sup_unreliable" ? b.supplierDelay[1] : b.supplierDelay[0]) * b.supplierVolatility[v] * (i.backup ? b.backupDelayMultiplier : 1) * delayMultiplier(s);
      if (i.strategic)
        i.strategic.deliveryWeeks.push(Number(!i.delay));
      i.cateringReserved = 0;
      i.deliveredWeek = false;
      const due = s.commitments.filter((c) => c.status === "open" && c.kind === "catering_booking" && c.dueMonth === s.month && c.dueWeek === s.week);
      const cateringStock = due.reduce((a, c) => a + Math.round(c.capacityImpactPct * b.capacity / 100), 0);
      if (!i.delay)
        buy(s, Math.max(minimumStock(s), demand(s) * b.cover[["lean", "standard", "stock_up"].indexOf(p.purchasing)]) + cateringStock - m.stockServings);
      i.cateringReserved = Math.min(cateringStock, m.stockServings);
      i.weekWait = 0;
      i.weekStockouts = 0;
      i.weekUtil = 0;
    }
    i.demandHistory.push(demand(s) * (1 + i.shock));
    let promo = p.promotion === "local_ads" ? b.localAdsLift : p.promotion === "loyalty_stamp" ? b.loyaltyLift[s.week - 1] : p.promotion === "weekday_deal" && s.day <= 4 ? b.weekdayDealLift : 0;
    let weight = b.days[s.day - 1];
    if (s.setup.situationId === "sta_weekend")
      weight *= s.day >= 5 ? 1.2 : (1 - 0.57 * 1.2) / 0.43;
    const raw = demand(s) * weight * (1 + i.shock) * (1 + promo * Math.min(1, p.promotionBudget / b.promoFullBudget) * (s.setup.situationId === "pro_discount_habit" ? 1.2 : 1) + (i.promoUntil > i.days ? 0.1 : 0)) * (s.setup.situationId === "pro_quiet_weekdays" && s.day <= 4 ? 0.75 : 1) * demandMultiplier(s) + i.remainder;
    const arrivals = Math.floor(raw);
    i.arrivalHistory.push(arrivals);
    i.remainder = raw - arrivals;
    const load = arrivals + i.queue;
    const cap = dailyCapacity(s);
    const served = Math.min(load, cap, Math.max(0, m.stockServings - i.cateringReserved)), unserved = load - served;
    const walk = Math.max(Math.round(unserved * b.walkAwayShare), unserved - b.queueLimit);
    i.queue = unserved - walk;
    const util = load / cap, wait = Math.round(b.baseWait + b.waitFactor * Math.max(0, util - b.waitThreshold) ** b.waitExponent);
    i.weekUtil += util;
    i.util += util;
    i.weekWait += wait;
    i.waits += wait;
    i.days++;
    const stockout = Number(m.stockServings - i.cateringReserved < load);
    i.weekStockouts += stockout;
    (i.serviceLog ?? (i.serviceLog = [])).push([i.days, arrivals, served, walk, wait, cap, load, stockout]);
    if (i.strategic && (p.priceAdjustPct < 0 || p.promotion === "weekday_deal" && s.day <= 4 || priceMultiplier(s) < 1))
      i.strategic.discountedOrders += served;
    recordOrderRevenue(s, served);
    consume(s, served);
    m.avgWaitMinutes = Math.round(i.waits / i.days);
    const snap = { month: s.month, week: s.week, day: s.day, arrivalGroups: Math.min(12, Math.ceil(arrivals / 5)), queueLength: i.queue, waitMinutes: wait, occupiedSlots: Math.min(12, Math.ceil(served / 6)), totalSlots: 12, unavailableDishes: m.stockServings === 0 ? ["Daily special"] : [], backlogStations: util > 1 ? ["cooking"] : [], departures: [{ reaction: "happy", count: served }, { reaction: "left_waiting", count: walk }] };
    if (s.day === 7) {
      for (const c of s.commitments.filter((c2) => c2.status === "open" && c2.dueMonth === s.month && c2.dueWeek === s.week)) {
        if (c.kind === "catering_booking") {
          const need = Math.round(c.capacityImpactPct * b.capacity / 100);
          c.status = i.cateringReserved >= need && p.staffingHours >= 3 ? "met" : "failed";
          if (c.status === "met") {
            consume(s, need, false, "Catering ingredients");
            i.cateringReserved -= need;
            ledger(s, "revenue", c.cashImpact - Math.round(c.cashImpact * 0.25), c.cashImpact, c.title);
          } else {
            revChange(s, -0.3);
            m.supplierTrust = clamp(m.supplierTrust - 5);
            ledger(s, "event", -Math.round(c.cashImpact * 0.25), 0, "Refund catering deposit");
          }
        } else
          c.status = "met";
      }
      i.cateringReserved = 0;
      const spoiled = Math.round(m.stockServings * b.spoilageRate * b.perishableShare);
      consume(s, spoiled, true);
      m.wastePct = Math.round(100 * i.waste / Math.max(1, i.bought + i.initialStock));
      chargeWeeklyCosts(s);
      strategicWeek(s);
      updateWeeklyReputation(s);
    }
    return snap;
  }

  // dist/src/explanations.js
  function review(s) {
    const i = I(s), m = s.metrics, entries = s.ledger.filter((x) => x.month === s.month);
    const explanations = ["cash", "profit"].map((metric) => {
      const key = metric === "cash" ? "cashDelta" : "profitDelta";
      const groups = /* @__PURE__ */ new Map();
      for (const e of entries)
        if (e[key])
          groups.set(e.cause, [...groups.get(e.cause) ?? [], e]);
      const causes = [...groups].map(([label, es]) => ({ label, amount: es.reduce((a, e) => a + e[key], 0), ledgerIds: es.map((e) => e.id) })).sort((a, b2) => Math.abs(b2.amount) - Math.abs(a.amount)).slice(0, 3);
      return { id: `${s.month}_${metric}`, metric, summary: `${metric === "cash" ? "Cash" : "Profit"} ${metric === "cash" ? m.cash - i.monthStart.cash >= 0 ? "rose" : "fell" : m.profitMonth >= 0 ? "was positive" : "was negative"} by $${Math.abs(metric === "cash" ? m.cash - i.monthStart.cash : m.profitMonth)}${causes.length ? " mainly reflecting " + causes.map((c) => c.label).join(", ") : ""}.`, causes };
    });
    for (const [metric, before, after, filter] of [
      ["reviews", i.monthStart.reviews, m.reviews, (e) => e.cause.startsWith("Weekly service:")],
      ["popularity", i.monthStart.popularity, m.popularity, (e) => e.kind === "promotion" || e.cause.startsWith("Weekly service:") || e.cause.startsWith("Decision:")],
      ["waste", i.monthStart.wastePct, m.wastePct, (e) => e.kind === "waste"],
      ["wait", i.monthStart.avgWaitMinutes, m.avgWaitMinutes, (e) => e.cause.startsWith("Weekly service:")]
    ]) {
      if (before === after)
        continue;
      const es = entries.filter(filter).slice(-3);
      if (es.length)
        explanations.push({ id: `${s.month}_${metric}`, metric, summary: `${{ reviews: "Customer rating", popularity: "Restaurant awareness", waste: "Cumulative waste share", wait: "Season-average wait time" }[metric]} changed from ${before.toFixed(1)} to ${after.toFixed(1)}${metric === "waste" ? "%" : metric === "wait" ? " minutes" : metric === "reviews" ? " stars" : " points"}. Related recorded activity is shown below; these records are not a counterfactual estimate.`, causes: es.map((e) => ({ label: e.cause, ledgerIds: [e.id] })) });
    }
    s.monthReviews.push({ month: s.month, revenue: entries.filter((e) => e.kind === "revenue").reduce((a, e) => a + e.profitDelta, 0), profit: m.profitMonth, cashStart: i.monthStart.cash, cashEnd: m.cash, popularityStart: i.monthStart.popularity, popularityEnd: m.popularity, reviewsStart: i.monthStart.reviews, reviewsEnd: m.reviews, explanations, carriedForward: copy(s.commitments.filter((c) => c.status === "open")), nextMonthRisks: [...m.cash < 2e3 ? ["Cash is below $2,000. Protect funds for essential stock and bills."] : [], ...m.avgWaitMinutes > 15 ? ["Season-average wait exceeds 15 minutes. Compare busy-day demand with capacity before setting staffing."] : [], ...m.supplierTrust < 65 && !i.backup ? ["Supplier trust is low. A delayed delivery may cause shortages."] : [], ...m.wastePct > 6 ? ["Cumulative waste exceeds 6%. Review stock coverage and remaining ingredients."] : [], ...s.month === "nov" ? ["December is the busiest month. Plan for peak days and any catering commitments."] : s.month === "dec" ? ["January demand slows. Review staffing and stock purchases before paying for excess capacity."] : []] });
    i.crisis || (i.crisis = m.cash < 0);
    s.availableAdjustments = [];
    s.phase = "month_review";
  }

  // dist/src/decision-feedback.js
  function changes(before, after) {
    const a = I(before), z = I(after), p = before.plan, q = after.plan, out = [];
    const add = (label, x, y, unit = "") => {
      if (x !== y)
        out.push({ label, before: x, after: y, unit });
    };
    for (const [k, label, unit] of [["cash", "Cash", "$"], ["profitMonth", "Month profit", "$"], ["stockServings", "Stock", " servings"], ["reviews", "Reviews", " stars"], ["popularity", "Popularity", " points"], ["staffMorale", "Staff morale", " points"], ["supplierTrust", "Supplier trust", " points"]])
      add(label, before.metrics[k], after.metrics[k], unit);
    add("Menu price adjustment", p.priceAdjustPct, q.priceAdjustPct, "%");
    add("Staffing level", p.staffingHours, q.staffingHours, "/5");
    add("Purchasing", p.purchasing, q.purchasing);
    add("Promotion", p.promotion, q.promotion);
    add("Cash reserve", p.cashReserve, q.cashReserve, "$");
    add("Spendable cash", spend(before), spend(after), "$");
    add("Estimated daily kitchen capacity", dailyCapacity(before), dailyCapacity(after), " meals");
    add("Base weekly wages", Math.round(b.wages * b.wageFactors[p.staffingHours - 1] * a.wageFactor), Math.round(b.wages * b.wageFactors[q.staffingHours - 1] * z.wageFactor), "$");
    add("Ingredient cost per serving", Number(cost(before).toFixed(2)), Number(cost(after).toFixed(2)), "$");
    add("Backup supply", a.backup ? "Active" : "Inactive", z.backup ? "Active" : "Inactive");
    add("Training arranged", a.training ? "Yes" : "No", z.training ? "Yes" : "No");
    add("Fixed price agreement", a.fixedPrice ? "Yes" : "No", z.fixedPrice ? "Yes" : "No");
    add("Temporary staffing days remaining", Math.max(0, a.tempUntil - a.days), Math.max(0, z.tempUntil - z.days), " days");
    add("Temporary demand boost days remaining", Math.max(0, a.promoUntil - a.days), Math.max(0, z.promoUntil - z.days), " days");
    add("Fatigue", Math.round(a.fatigue * 100), Math.round(z.fatigue * 100), "%");
    add("Open commitments", before.commitments.filter((c) => c.status === "open").length, after.commitments.filter((c) => c.status === "open").length);
    return out;
  }
  var display = (v, u) => typeof v === "number" ? u === "$" ? `${v < 0 ? "-" : ""}$${Math.abs(v).toLocaleString("en-US")}` : `${Number(v.toFixed(2))}${u}` : v.replaceAll("_", " ");
  function feedback(before, after, detail) {
    const impacts = changes(before, after);
    return `${impacts.length ? impacts.map((x) => `${x.label}: ${display(x.before, x.unit)} \u2192 ${display(x.after, x.unit)}`).join("; ") + "." : "No immediate change to tracked metrics or plan."} ${detail} Future sales, waits and reviews depend on actual demand and operations.`;
  }

  // dist/src/events/effects.js
  function resolveChoice(s, eventId, choiceId) {
    if (s.pendingDecision?.templateId === "strategic_dilemma")
      return resolveStrategic(s, eventId, choiceId);
    if (s.phase !== "awaiting_choice")
      return wrong();
    const c = s.pendingDecision?.choices.find((c2) => c2.id === choiceId && c2.enabled);
    if (!c || s.pendingDecision?.eventId !== eventId)
      return err("UNKNOWN_CHOICE", "Invalid choice");
    const before = s;
    s = copy(s);
    const d = s.pendingDecision, i = I(s), label = c.label.toLowerCase();
    const quote = quoteChoice(s, d.templateId, c.label), charge = quote.charge;
    if (!quote.enabled)
      return err("UNKNOWN_CHOICE", "Insufficient cash");
    const m = s.metrics, p = s.plan, id = d.templateId;
    let actual = charge;
    if (quote.units > 0) {
      actual = buy(s, quote.units, /emergency stock/.test(label) ? "Emergency stock purchase" : "Substitute delivery", charge);
    } else if (charge)
      ledger(s, "event", -charge, -charge, c.label);
    const impact = b.eventImpact[vols.indexOf(s.setup.volatility)];
    const boost = (x, days = 7) => {
      i.capacityBoost = x * impact;
      i.capacityUntil = i.days + days;
    };
    const hire = () => {
      i.tempUntil = Math.min(112, i.days + b.tempDurationDays);
      const dueDay = i.tempUntil - 1;
      const due = months[Math.floor(dueDay / 28)];
      const dueWeek = Math.floor(dueDay % 28 / 7) + 1;
      for (const c2 of s.commitments)
        if (c2.kind === "hiring" && c2.status === "open" && !c2.id.startsWith("strategy_"))
          c2.status = "cancelled";
      s.commitments.push({ id: `hire_${i.days}`, kind: "hiring", title: "Temporary staff", dueMonth: due, dueWeek, cashImpact: -b.tempWeeklyWages * 3, capacityImpactPct: 0, status: "open" });
    };
    const backup = () => {
      i.backup = true;
      s.commitments.push({ id: `backup_${i.days}`, kind: "supplier_contract", title: "Backup supplier agreement", dueMonth: s.month, dueWeek: s.week, cashImpact: 0, capacityImpactPct: 0, status: "met" });
    };
    if (choiceId !== "hold" && d.whyNow.startsWith("Opening situation.") && s.setup.situationId === "pri_underpriced") {
      if (label === "raise best-seller price") {
        p.priceAdjustPct = Math.min(15, p.priceAdjustPct + 5);
        i.costFactor = b.cost + 0.3 * 0.65 * 0.35;
      } else if (label === "reduce portion") {
        i.costFactor *= 0.97;
        revChange(s, -0.1 * impact);
      }
    } else if (choiceId !== "hold" && d.whyNow.startsWith("Opening situation.") && s.setup.situationId === "exp_inconsistent") {
      if (label === "retrain staff") {
        if (!i.training)
          i.trainingMonth = months.indexOf(s.month);
        i.training = true;
      } else if (label === "replace dish") {
        if (m.stockServings > i.cateringReserved)
          consume(s, 1, true, "Replacement dish");
        revChange(s, 0.1 * impact);
      } else if (label === "apologize")
        revChange(s, 0.1 * impact);
    } else if (choiceId !== "hold" && d.whyNow.startsWith("Opening situation.") && s.setup.situationId === "exp_low_repeat") {
      if (label === "start loyalty stamps") {
        p.promotion = "loyalty_stamp";
        i.promoUntil = i.days + 7;
        popChange(s, 2 * impact);
      } else if (label === "ask for a referral")
        popChange(s, 4 * impact);
    } else if (choiceId !== "hold" && d.whyNow.startsWith("Opening situation.") && s.setup.situationId === "exp_slow_service") {
      if (label === "adjust staffing")
        p.staffingHours = Math.min(5, p.staffingHours + 1);
      else if (label === "simplify menu") {
        boost(0.05);
        revChange(s, -0.1 * impact);
      } else if (label === "apologize")
        revChange(s, 0.1 * impact);
    } else if (choiceId !== "hold")
      switch (id) {
        case "supplier_delay_warning":
          if (/sign/.test(label))
            backup();
          if (/simplify/.test(label)) {
            boost(0.05);
            revChange(s, -0.1 * impact);
          }
          break;
        case "supplier_price_hike":
          if (/lock/.test(label)) {
            i.fixedPrice = true;
            s.commitments.push({ id: `fixed_${i.days}`, kind: "supplier_contract", title: "Fixed price agreement", dueMonth: "jan", dueWeek: 4, cashImpact: 0, capacityImpactPct: 0, status: "open" });
          } else if (/switch/.test(label))
            m.supplierTrust = clamp(m.supplierTrust - 5);
          else
            i.costFactor *= 1.05;
          break;
        case "backup_supplier_offer":
          if (label === "sign")
            backup();
          break;
        case "supplier_early_payment_demand":
          if (label === "pay now")
            m.supplierTrust = clamp(m.supplierTrust + 5);
          else if (label === "negotiate")
            m.supplierTrust = clamp(m.supplierTrust - 2);
          else
            p.purchasing = "lean";
          break;
        case "spoilage_risk":
        case "stock_clearance_choice":
          if (/donate/.test(label)) {
            consume(s, Math.round(m.stockServings * 0.2), true, "Donated excess inventory");
            popChange(s, 2 * impact);
          } else if (/discount|special/.test(label)) {
            p.promotion = "weekday_deal";
            i.promoUntil = i.days + 7;
            p.priceAdjustPct = Math.max(-10, p.priceAdjustPct - 5);
          }
          break;
        case "delivery_substitute_offer":
          revChange(s, -0.1 * impact);
          break;
        case "staff_absence":
          if (/temp/.test(label))
            hire();
          else if (/cover/.test(label)) {
            i.fatigue = clamp(i.fatigue + 0.1, 0, 1);
            m.staffMorale = clamp(m.staffMorale - 5);
          } else
            boost(-0.15);
          break;
        case "staff_burnout":
          if (/rest/.test(label)) {
            boost(-0.1, 2);
            i.fatigue = clamp(i.fatigue - 0.15, 0, 1);
          } else if (/bonus/.test(label))
            m.staffMorale = clamp(m.staffMorale + 10);
          else
            m.staffMorale = clamp(m.staffMorale - 8);
          break;
        case "temp_staff_offer":
          hire();
          break;
        case "training_payoff":
          boost(0.05);
          break;
        case "weekday_slump":
          if (/deal/.test(label)) {
            p.promotion = "weekday_deal";
            i.promoUntil = i.days + 7;
          } else
            p.staffingHours = Math.max(1, p.staffingHours - 1);
          break;
        case "viral_local_mention":
          popChange(s, (/lean/.test(label) ? 5 : 2) * impact);
          if (/lean/.test(label))
            i.promoUntil = i.days + 7;
          break;
        case "promo_success_overload":
          if (/limit/.test(label)) {
            i.promoUntil = 0;
            p.promotion = "none";
          } else if (/add/.test(label))
            hire();
          else
            revChange(s, -0.2 * impact);
          break;
        case "discount_regret":
          if (/end/.test(label)) {
            p.promotion = "none";
            i.discount = false;
          } else if (/loyalty/.test(label)) {
            p.promotion = "loyalty_stamp";
            i.discount = false;
          } else
            i.discount = true;
          break;
        case "catering_booking_offer":
          if (/accept|negotiate smaller/.test(label)) {
            const due = months[Math.min(3, months.indexOf(s.month) + 1)];
            const total = label === "accept" ? 2400 : 1200;
            ledger(s, "event", Math.round(total * 0.25), 0, "Catering deposit");
            s.commitments.push({ id: `booking_${i.days}`, kind: "catering_booking", title: "Catering delivery", dueMonth: due, dueWeek: 2, cashImpact: total, capacityImpactPct: label === "accept" ? 12 : 6, status: "open" });
          }
          break;
        case "group_booking_walkin":
          if (/accept/.test(label)) {
            const n = Math.min(20, m.stockServings - i.cateringReserved);
            if (n > 0) {
              consume(s, n, false, "Group booking ingredients");
              ledger(s, "revenue", n * b.ticket, n * b.ticket, "Group booking");
              boost(-0.1, 2);
            }
          }
          break;
        case "rival_promo":
          if (/match/.test(label))
            p.priceAdjustPct = Math.max(-10, p.priceAdjustPct - 5);
          else if (/differentiate/.test(label))
            popChange(s, 3 * impact);
          else
            popChange(s, -2 * impact);
          break;
        case "rival_copies_offering":
          popChange(s, (label === "respond" ? 2 : -2) * impact);
          break;
        case "price_complaint":
          if (/roll back/.test(label))
            p.priceAdjustPct = 0;
          else
            revChange(s, (/explain/.test(label) ? 0.1 : -0.1) * impact);
          break;
        case "cost_rise_notice":
          if (/raise/.test(label))
            p.priceAdjustPct = Math.min(15, p.priceAdjustPct + 5);
          else if (/shrink/.test(label)) {
            i.costFactor *= 0.97;
            revChange(s, -0.2 * impact);
          } else
            i.costFactor *= 1.03;
          break;
        case "review_blowup":
          if (/compensate|respond/.test(label))
            revChange(s, (/compensate/.test(label) ? 0.2 : 0.1) * impact);
          else
            popChange(s, -3 * impact);
          break;
        case "loyal_regulars_feedback":
          popChange(s, (/referral/.test(label) ? 4 : 1) * impact);
          break;
        case "holiday_party_rush":
          if (/take/.test(label))
            i.promoUntil = i.days + 7;
          else
            boost(0.05);
          break;
        case "january_cash_squeeze":
          if (/cut/.test(label))
            p.staffingHours = Math.max(1, p.staffingHours - 1);
          else if (/reserve/.test(label))
            p.cashReserve = 0;
          else
            m.supplierTrust = clamp(m.supplierTrust - 3);
          break;
        case "weekly_cost_check":
          if (/lean/.test(label))
            p.purchasing = "lean";
          else if (/standard/.test(label))
            p.purchasing = "standard";
          break;
        case "service_check":
          if (/add hours/.test(label))
            p.staffingHours = Math.min(5, p.staffingHours + 1);
          else if (/reduce hours/.test(label))
            p.staffingHours = Math.max(1, p.staffingHours - 1);
          break;
        case "hire_cost_regret":
          if (/end/.test(label)) {
            i.tempUntil = 0;
            for (const c2 of s.commitments)
              if (c2.kind === "hiring" && c2.status === "open" && !c2.id.startsWith("strategy_"))
                c2.status = "cancelled";
          } else if (/retrain/.test(label)) {
            i.fatigue = clamp(i.fatigue - 0.1, 0, 1);
          }
          break;
      }
    ledger(s, "event", 0, 0, `Decision: ${c.label}`);
    s.ledger[s.ledger.length - 1].sourceId = eventId;
    s.decisionHistory.push({ eventId, templateId: d.templateId, month: s.month, week: s.week, choiceId, choiceLabel: c.label, resultSummary: feedback(before, s, tradeoff(before, d.templateId, c.label, d.whyNow.startsWith("Opening situation."), choiceId)) });
    delete s.pendingDecision;
    s.phase = "running";
    return ok(s);
  }

  // dist/src/scenario-objectives.js
  var sum = (a) => a.reduce((x, y) => x + y, 0);
  var round = (x) => Number(x.toFixed(2));
  var ratio = (n, d) => d ? 100 * n / d : null;
  var min = (metric, target) => ({ metric, target, direction: "at_least" });
  var max = (metric, target) => ({ metric, target, direction: "at_most" });
  var objectives = {
    sup_unreliable: { title: "Restore reliable ingredient supply", lesson: "Supply resilience versus inventory and cash cost", rules: [min("ontime", 85), max("stockout", 12)], focus: ["stock", "supplier", "cash"] },
    sup_single: { title: "Build a resilient supply network", lesson: "Supplier concentration versus recurring cost", rules: [min("trust", 85), max("stockout", 12)], focus: ["supplier", "stock", "profit"] },
    sup_spoilage: { title: "Make inventory productive", lesson: "Reduce waste without understocking", rules: [max("waste", 1.6), max("stockout", 10)], focus: ["waste", "stock", "cash"] },
    pro_quiet_weekdays: { title: "Fill the quiet weekdays", lesson: "Shift demand without sacrificing margins", rules: [min("weekdayServed", 32), min("profitMargin", 6)], focus: ["weekdayServed", "profit", "popularity"] },
    pro_discount_habit: { title: "Escape discount dependency", lesson: "Preserve demand without eroding margins", rules: [max("discountShare", 25), min("profitMargin", 12)], focus: ["profit", "discountShare", "popularity"] },
    pro_unknown: { title: "Get discovered", lesson: "Build awareness while protecting the ability to serve", rules: [min("popGain", 22), max("walkRate", 15)], focus: ["popularity", "arrivals", "walkRate"] },
    sta_weekend: { title: "Manage the weekend rush", lesson: "Peak-day capacity versus payroll", rules: [max("weekendOverload", 65), min("profitMargin", 5)], focus: ["weekendOverload", "wages", "profit"] },
    sta_turnover: { title: "Rebuild a sustainable team", lesson: "Retain morale while controlling labor costs", rules: [min("morale", 60), min("profitMargin", 4)], focus: ["morale", "wages", "profit"] },
    sta_peak_slow: { title: "Remove kitchen bottlenecks", lesson: "Capacity improvement versus investment cost", rules: [max("overload", 30), max("walkRate", 12)], focus: ["overload", "walkRate", "wages"] },
    pri_underpriced: { title: "Earn enough per order", lesson: "Price realization versus volume", rules: [min("ticket", 15), min("profitMargin", 9)], focus: ["ticket", "profit", "arrivals"] },
    pri_cost_rise: { title: "Restore healthy unit economics", lesson: "Ingredient costs versus price and demand", rules: [max("ingredientRatio", 38.5), min("profitMargin", 11)], focus: ["ingredientRatio", "profit", "ticket"] },
    pri_sensitive: { title: "Keep value without losing margin", lesson: "Price sensitivity versus margin", rules: [min("profitMargin", 8), max("discountShare", 35), min("review", 4.1)], focus: ["profit", "ticket", "reviews"] },
    exp_slow_service: { title: "Serve customers faster", lesson: "Service speed versus expense", rules: [max("wait", 15), max("walkRate", 12)], focus: ["wait", "walkRate", "wages"] },
    exp_inconsistent: { title: "Deliver consistently good service", lesson: "Reliability rather than a single strong review", rules: [max("weakWeeks", 25), min("review", 4.3)], focus: ["weakWeeks", "reviews", "stock"] },
    exp_low_repeat: { title: "Build a reason to return", lesson: "Sustainable loyalty-building rather than short-term discounts", rules: [min("repeatIndex", 55), min("popGain", 12), min("profitMargin", 4)], focus: ["repeatIndex", "popularity", "profit"] }
  };
  var desc = {
    stockout: ["Stockout days", "%", "Share of operating days when available regular stock was below workload.", "Compare stock coverage and available cash; extra stock can spoil."],
    ontime: ["On-time delivery weeks", "%", "Share of weekly delivery windows without a simulated delay; not a guarantee of sufficient quantities.", "Compare backup sourcing and the cost of protection."],
    trust: ["Supplier trust", "points", "Modeled supplier relationship score.", "Avoid damaging the supplier relationship while reviewing purchasing costs."],
    waste: ["Discarded ingredient share", "%", "Share of purchased and starting servings discarded.", "Buy closer to demand, but protect availability."],
    ingredientRatio: ["Ingredient expense / sales", "%", "Consumed and wasted ingredient expense divided by all recognized revenue.", "Compare selling price, unit cost and waste; do not just reduce stock."],
    profitMargin: ["Net profit margin", "%", "Recognized season profit divided by revenue.", "Compare wages, ingredient expense and price against sales."],
    popGain: ["Popularity gain", "points", "Awareness points above the starting level.", "Build awareness when you have stock and capacity to serve additional demand."],
    weekdayServed: ["Meals served per weekday", "meals", "Average regular orders completed Monday\u2013Thursday.", "Shift demand toward quiet days while controlling discount and staffing costs."],
    discountShare: ["Discounted regular orders", "%", "Share of regular orders served with a below-base price adjustment, weekday deal or strategic discount.", "Compare loyalty and targeted promotion against broad discounts."],
    morale: ["Staff morale", "points", "Modeled morale, not a measured employee retention rate.", "Balance workload and payroll; explore training or retention investments."],
    weekendOverload: ["Overloaded Fri\u2013Sun days", "%", "Share of Friday\u2013Sunday days with workload above capacity.", "Compare peak capacity against the cost of recurring wages."],
    overload: ["Overloaded operating days", "%", "Share of days with workload above capacity.", "Improve capacity or spread demand while protecting margin."],
    walkRate: ["Regular orders lost to walkaways", "%", "Recorded walkaways divided by regular arrivals. Queue carryover can move departures between days.", "Balance inventory and peak capacity rather than chasing arrivals alone."],
    ticket: ["Regular sales per meal", "$", "Recognized regular order revenue divided by regular meals served.", "Compare pricing and discounting against customer volume."],
    review: ["Customer rating", "stars", "Current modeled customer rating.", "Protect service quality and price fairness."],
    wait: ["Season-average wait", "min", "Arithmetic mean of modeled daily waiting times.", "Increase capacity or spread demand; check costs."],
    weakWeeks: ["Weeks with rating below 4.2", "%", "Share of completed weeks with a closing rating below 4.2.", "Improve consistency through stock, staffing and quality investments."],
    loyaltyWeeks: ["Active paid loyalty weeks", "weeks", "Completed weeks using a funded loyalty program; a strategy proxy, not observed repeat customers.", "Balance loyalty investment with realized margins."],
    repeatIndex: ["Repeat-demand index", "points", "Modeled propensity to return, starting at 35/100. It is not a measured retention percentage. Consistent service and funded loyalty can raise it; stockouts and poor service can lower it.", "Compare service consistency and loyalty investments with their cost."],
    marginDollars: ["Season profit", "$", "Recognized season earnings.", "Review sales and expenses."]
  };
  function scenarioMission(s) {
    const i = I(s), x = i.strategic, m = s.metrics, days = i.days, log = i.serviceLog ?? [], revenue = sum(s.ledger.filter((e) => e.kind === "revenue").map((e) => e.profitDelta)), regularRevenue = sum(s.ledger.filter((e) => e.kind === "revenue" && e.cause === "Customer orders").map((e) => e.profitDelta)), served = sum(log.map((r) => r[2])), weekday = log.filter((r) => (r[0] - 1) % 7 < 4), weekend = log.filter((r) => (r[0] - 1) % 7 >= 4), reviews = i.weeklyReviews.slice(1), objective = objectives[s.setup.situationId], finished = s.phase === "complete";
    const values = { stockout: ratio(sum(log.map((r) => r[7])), days), ontime: ratio(sum(x.deliveryWeeks), x.deliveryWeeks.length), trust: m.supplierTrust, waste: days ? ratio(i.waste, i.bought + i.initialStock) : null, ingredientRatio: ratio(-sum(s.ledger.filter((e) => e.kind === "ingredients_used" || e.kind === "waste").map((e) => e.profitDelta)), revenue), profitMargin: ratio(m.profitSeason, revenue), popGain: m.popularity - i.start.popularity, weekdayServed: weekday.length ? sum(weekday.map((r) => r[2])) / weekday.length : null, discountShare: ratio(x.discountedOrders, served), morale: m.staffMorale, weekendOverload: ratio(weekend.filter((r) => r[6] > r[5]).length, weekend.length), overload: ratio(log.filter((r) => r[6] > r[5]).length, days), walkRate: ratio(sum(log.map((r) => r[3])), sum(log.map((r) => r[1]))), ticket: served ? regularRevenue / served : null, review: m.reviews, wait: days ? m.avgWaitMinutes : null, weakWeeks: ratio(reviews.filter((r) => r < 4.2).length, reviews.length), loyaltyWeeks: x.loyaltyWeeks, marginDollars: m.profitSeason, repeatIndex: x.repeatIndex };
    const criteria = objective.rules.map((r) => {
      const [label, unit, meaning, action] = desc[r.metric];
      const actual = values[r.metric] === null ? null : round(values[r.metric]);
      const met = actual === null ? null : r.direction === "at_least" ? actual >= r.target : actual <= r.target;
      const progress = actual === null ? null : met ? 100 : r.direction === "at_least" ? clamp(100 * actual / Math.max(0.01, r.target)) : clamp(100 * r.target / Math.max(0.01, actual));
      return { id: r.metric, label, actual, target: r.target, unit, direction: r.direction, met, progress, status: actual === null || !days ? "not_started" : finished ? met ? "achieved" : "missed" : met ? "on_target" : "at_risk", meaning, action, display: `${label}: ${actual === null ? "not measured yet" : `${actual}${unit === "%" ? "%" : " " + unit}`} (target ${r.direction === "at_least" ? "\u2265" : "\u2264"} ${r.target}${unit === "%" ? "%" : " " + unit})` };
    });
    const metCount = criteria.filter((r) => r.met === true).length, achieved = finished && metCount === criteria.length, score = sum(criteria.map((r) => r.progress ?? 0)) / criteria.length;
    const status = finished ? achieved ? "achieved" : metCount ? "partly_achieved" : "not_achieved" : !days ? "not_started" : metCount === criteria.length ? "on_target" : "at_risk";
    const summary = finished ? `${metCount} of ${criteria.length} scenario objectives achieved.${achieved ? "" : ` Outside target: ${criteria.filter((r) => !r.met).map((r) => r.label).join(", ")}.`}` : !days ? "These are your scenario objectives." : `${metCount} of ${criteria.length} objectives currently on target. This is not a forecast of final success.`;
    return { id: s.setup.situationId, title: objective.title, status, achieved, metCount, totalCriteria: criteria.length, criteria, score, summary, daysCompleted: days, totalDays: 112, targetNote: void 0 };
  }
  var scenarioMode = mode;

  // dist/src/mission.js
  var missionNames = { cash_stability: "Protect cash", service_quality: "Improve service quality", controlled_growth: "Grow sustainably", reduce_waste: "Reduce ingredient waste", better_reviews: "Improve customer reviews" };
  var ratingTarget = (start, gain) => Math.round(Math.max(start, Math.min(start + gain, b.goalThresholds.reviewTargetCeiling)) * 10) / 10;
  function getMissionProgress(s) {
    if (scenarioMode(s))
      return scenarioMission(s);
    const i = I(s), m = s.metrics, t = b.goalThresholds, finished = s.phase === "complete", started = i.days > 0, rows = [];
    const add = (id, label, actual, target, unit, direction, meaning, action, progress, irreversible = false) => {
      const met = actual === null ? null : direction === "at_least" ? actual >= target : actual <= target;
      const status2 = met === null ? "not_started" : finished ? met ? "achieved" : "missed" : !met && irreversible ? "unrecoverable" : !started ? "not_started" : met ? "on_target" : "at_risk";
      const fmt = (n) => unit === "$" ? "$" + n.toLocaleString("en-US") : unit === "%" ? `${n}%` : `${n}${unit ? " " + unit : ""}`;
      rows.push({ id, label, actual, target, unit, direction, met, progress: progress === null ? null : clamp(progress), status: status2, meaning, action, display: `${label}: ${actual === null ? "not measured yet" : fmt(actual)} (target ${direction === "at_least" ? "at least" : "at most"} ${fmt(target)})${finished ? met ? " \u2014 achieved." : " \u2014 missed." : "."}` });
    };
    const review2 = (gain) => {
      const target = ratingTarget(i.start.reviews, gain), delta = Math.round((m.reviews - i.start.reviews) * 10), need = Math.round((target - i.start.reviews) * 10);
      add("reviews", "Customer rating", m.reviews, target, "stars", "at_least", `Starting rating ${i.start.reviews.toFixed(1)} stars. Better service, reliable stock and fair prices support future demand.`, "Check stock availability, peak-day waits, training and price fairness.", need > 0 ? 100 * delta / need : m.reviews >= target ? 100 : 0);
    };
    switch (s.setup.goal) {
      case "cash_stability":
        add("cash_floor", "Lowest cash balance", i.minCash, t.reserve, "$", "at_least", "A cash buffer pays bills even when sales or deliveries disappoint.", "Keep discretionary purchases affordable and plan for rent and payroll.", i.crisis ? 0 : 100 * i.minCash / t.reserve, true);
        add("negative_months", "Months ending below zero", s.monthReviews.filter((r) => r.cashEnd < 0).length, 0, "months", "at_most", "A negative month-end balance signals a cash crisis and caps the overall score.", "Avoid further cash shortfalls; a past negative month cannot be undone this season.", i.crisis ? 0 : 100, true);
        break;
      case "service_quality":
        add("wait", "Season-average wait", started ? m.avgWaitMinutes : null, t.wait, "min", "at_most", "Long waits can cause lost orders and lower ratings. This is the model\u2019s average of daily waits, not a per-customer survey.", "Compare peak-day demand with capacity; ensure stock is available and consider temporary staffing.", started ? 100 * t.wait / Math.max(t.wait, m.avgWaitMinutes) : null, started && Math.round((i.waits + (112 - i.days) * b.baseWait) / 112) > t.wait);
        review2(t.reviewServiceGain);
        break;
      case "controlled_growth":
        add("popularity", "Popularity gain", m.popularity === i.start.popularity ? 0 : Number((m.popularity - i.start.popularity).toFixed(10)), t.growth, "points", "at_least", "Awareness supports demand, but growth without capacity can create queues.", "Use measured promotion and protect customer experience.", 100 * (m.popularity - i.start.popularity) / t.growth);
        add("load", "Average kitchen workload", started ? Number((100 * i.util / i.days).toFixed(10)) : null, 100 * t.utilisation, "%", "at_most", "Above 100% means the workload exceeds capacity on average. Busy days can be worse.", "Plan capacity and stock before attracting more orders.", started ? 100 * t.utilisation / Math.max(t.utilisation, i.util / i.days) : null);
        break;
      case "reduce_waste":
        add("waste", "Ingredient waste", started ? m.wastePct : null, t.waste, "%", "at_most", "Spoiled or discarded stock consumes margin; excessively low stock can also hurt service.", "Match purchasing to demand and remaining stock without causing shortages.", started ? 100 * t.waste / Math.max(t.waste, m.wastePct) : null);
        {
          const target = Math.round((i.start.reviews - t.reviewWasteTolerance) * 10) / 10;
          add("reviews", "Customer rating", m.reviews, target, "stars", "at_least", `Protect the starting ${i.start.reviews.toFixed(1)}-star reputation while cutting waste.`, "Do not reduce stock so far that customers cannot order.", 100 * (Math.round((m.reviews - target) * 10) + 1));
        }
        break;
      case "better_reviews":
        review2(t.reviewGain);
        break;
    }
    const metCount = rows.filter((r) => r.met === true).length, achieved = finished && metCount === rows.length;
    const score = achieved ? 100 : clamp(s.setup.goal === "cash_stability" ? rows[0].progress ?? 0 : rows.reduce((a, r) => a + (r.progress ?? 0), 0) / rows.length);
    const status = finished ? achieved ? "achieved" : metCount > 0 ? "partly_achieved" : "not_achieved" : rows.some((r) => r.status === "unrecoverable") ? "unrecoverable" : !started ? "not_started" : metCount === rows.length ? "on_target" : "at_risk";
    const adjustedTarget = (s.setup.goal === "service_quality" || s.setup.goal === "better_reviews") && ratingTarget(i.start.reviews, s.setup.goal === "service_quality" ? t.reviewServiceGain : t.reviewGain) < i.start.reviews + (s.setup.goal === "service_quality" ? t.reviewServiceGain : t.reviewGain) - 1e-8;
    const summary = finished ? achieved ? "All mission targets achieved." : `${metCount} of ${rows.length} mission targets achieved. ${rows.filter((r) => !r.met).map((r) => r.label).join(" and ")} ${rows.filter((r) => !r.met).length === 1 ? "was" : "were"} outside the target.` : status === "not_started" ? "These are your targets for the season." : status === "unrecoverable" ? "At least one season target cannot be recovered; keep managing the business and improve remaining targets." : status === "on_target" ? "Currently on target. Keep monitoring as demand changes." : "At least one target is currently at risk. You can still improve before the season ends.";
    return { id: s.setup.goal, title: missionNames[s.setup.goal], status, achieved, metCount, totalCriteria: rows.length, criteria: rows, score, summary, daysCompleted: i.days, totalDays: 112, targetNote: adjustedTarget ? `Your restaurant starts with a strong rating, so the improvement target is adjusted to ${ratingTarget(i.start.reviews, s.setup.goal === "service_quality" ? t.reviewServiceGain : t.reviewGain).toFixed(1)} stars rather than demanding a near-perfect rating.` : void 0 };
  }

  // dist/src/scoring.js
  function getScore(s) {
    const i = I(s), m = s.metrics, w = mode(s) ? { supply_inventory: { reviews: 0.15, profit: 0.35, popularity: 0.1, goal: 0.4 }, staffing_capacity: { reviews: 0.2, profit: 0.3, popularity: 0.1, goal: 0.4 }, promotion_demand: { reviews: 0.15, profit: 0.25, popularity: 0.2, goal: 0.4 }, pricing_profit: { reviews: 0.15, profit: 0.35, popularity: 0.1, goal: 0.4 }, experience_reputation: { reviews: 0.25, profit: 0.25, popularity: 0.1, goal: 0.4 } }[s.setup.challenge] : catalog.scoringWeights, revenue = s.ledger.filter((e) => e.kind === "revenue").reduce((a, e) => a + e.profitDelta, 0);
    const sales = s.phase === "complete" ? s.monthReviews.reduce((a, r) => a + r.revenue, 0) : revenue;
    const reviews = clamp(100 * (m.reviews - b.scoreReviewMin) / (b.scoreReviewMax - b.scoreReviewMin)), profit = clamp(100 * m.profitSeason / Math.max(1, sales) / b.scoreProfitMargin), popularity = clamp(100 * (m.popularity - i.start.popularity + b.scorePopularityOffset) / b.scorePopularityRange), goal = getMissionProgress(s).score;
    return { total: Math.min(i.crisis ? b.crisisScoreCap : 100, reviews * w.reviews + profit * w.profit + popularity * w.popularity + goal * w.goal), reviews, profit, popularity, goal, weights: copy(w), cappedByCashCrisis: i.crisis };
  }
  function businessHeadline(s) {
    return I(s).crisis ? "Cash crisis during the season" : s.metrics.profitSeason > 0 ? "Profitable season" : s.metrics.profitSeason === 0 ? "Break-even season" : "Loss-making season";
  }
  function getSeasonResult(s) {
    if (s.phase !== "complete")
      return wrong();
    const mission = getMissionProgress(s), i = I(s), m = s.metrics, achieved = mission.achieved;
    return ok({ campaignId: s.campaignId, runNumber: s.runNumber, seed: s.seed, setup: copy(s.setup), final: copy(m), monthlyProfit: s.monthReviews.map((r) => ({ month: r.month, profit: r.profit, cashEnd: r.cashEnd })), score: getScore(s), goalOutcome: { achieved, headline: `${businessHeadline(s)} \u2014 mission ${achieved ? "achieved" : mission.status === "partly_achieved" ? "partly achieved" : "incomplete"}`, details: [mission.title, mission.summary, ...mission.criteria.map((r) => r.display), ...mission.targetNote ? [mission.targetNote] : []] }, highlights: [`${businessHeadline(s)}. Season profit ${m.profitSeason < 0 ? "-" : ""}$${Math.abs(m.profitSeason).toLocaleString("en-US")}; closing cash $${m.cash.toLocaleString("en-US")}.`, ...achieved ? [text.highlights.goalAchieved] : [], ...i.crisis ? [text.highlights.cashCrisis] : [], ...s.commitments.some((c) => c.kind === "catering_booking" && c.status === "met") ? [text.highlights.cateringMet] : [], ...s.commitments.some((c) => c.kind === "catering_booking" && c.status === "failed") ? [text.highlights.cateringFailed] : [], ...mission.criteria.filter((r) => !r.met).map((r) => r.action), text.highlights.retry] });
  }

  // dist/src/schema.js
  function matches(value, s) {
    if (s.const !== void 0 && s.const !== value)
      return false;
    if (s.enum && !s.enum.includes(value))
      return false;
    if (s.type === "object") {
      if (!value || typeof value !== "object" || Array.isArray(value))
        return false;
      const o = value;
      if (s.required?.some((k) => !Object.prototype.hasOwnProperty.call(o, k)))
        return false;
      for (const [k, v] of Object.entries(o)) {
        const p = s.properties?.[k];
        if (!p && s.additionalProperties === false)
          return false;
        if (p && !matches(v, p))
          return false;
      }
    } else if (s.type === "array") {
      if (!Array.isArray(value) || value.length < (s.minItems ?? 0) || value.length > (s.maxItems ?? Infinity))
        return false;
      if (s.items && !value.every((v) => matches(v, s.items)))
        return false;
    } else if (s.type === "integer" || s.type === "number") {
      if (typeof value !== "number" || !Number.isFinite(value) || s.type === "integer" && !Number.isInteger(value) || value < (s.minimum ?? -Infinity) || value > (s.maximum ?? Infinity))
        return false;
    } else if (s.type === "string") {
      if (typeof value !== "string")
        return false;
      if (s.format === "date-time" && !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/i.test(value))
        return false;
    } else if (s.type === "boolean" && typeof value !== "boolean")
      return false;
    return true;
  }

  // dist/src/schemas-data.js
  var SaveFileSchema = { "$schema": "https://json-schema.org/draft/2020-12/schema", "title": "SaveFile", "type": "object", "properties": { "format": { "const": "rushhour-save" }, "contractVersion": { "const": "1.0.0" }, "engineVersion": { "enum": ["1.0.0", "1.0.1", "1.0.2", "1.0.3"] }, "savedAtIso": { "type": "string", "format": "date-time" }, "campaign": { "type": "object", "properties": { "contractVersion": { "const": "1.0.0" }, "campaignId": { "type": "string" }, "runNumber": { "type": "integer", "minimum": 1 }, "setup": { "type": "object", "properties": { "contractVersion": { "const": "1.0.0" }, "situationId": { "type": "string" }, "challenge": { "enum": ["supply_inventory", "promotion_demand", "staffing_capacity", "pricing_profit", "experience_reputation"] }, "cuisineLabel": { "type": "string" }, "goal": { "enum": ["cash_stability", "service_quality", "controlled_growth", "reduce_waste", "better_reviews"] }, "constraint": { "enum": ["cash", "kitchen_capacity", "staff", "supplier_reliability", "customer_awareness"] }, "volatility": { "enum": ["steady", "variable", "unpredictable"] }, "skin": { "enum": ["food_truck", "small_restaurant", "large_restaurant"] }, "seed": { "type": "integer", "minimum": 0, "maximum": 4294967295 } }, "required": ["contractVersion", "situationId", "challenge", "cuisineLabel", "goal", "constraint", "volatility", "skin"], "additionalProperties": false }, "seed": { "type": "integer", "minimum": 0, "maximum": 4294967295 }, "rngCursor": { "type": "integer", "minimum": 0 }, "month": { "enum": ["oct", "nov", "dec", "jan"] }, "week": { "type": "integer", "minimum": 1, "maximum": 4 }, "day": { "type": "integer", "minimum": 1, "maximum": 7 }, "phase": { "enum": ["forecast", "planning", "running", "awaiting_choice", "month_review", "complete"] }, "metrics": { "type": "object", "properties": { "cash": { "type": "integer" }, "popularity": { "type": "number", "minimum": 0, "maximum": 100 }, "reviews": { "type": "number", "minimum": 1, "maximum": 5 }, "profitMonth": { "type": "integer" }, "profitSeason": { "type": "integer" }, "stockServings": { "type": "integer", "minimum": 0 }, "staffMorale": { "type": "number", "minimum": 0, "maximum": 100 }, "supplierTrust": { "type": "number", "minimum": 0, "maximum": 100 }, "avgWaitMinutes": { "type": "number", "minimum": 0 }, "wastePct": { "type": "number", "minimum": 0, "maximum": 100 } }, "required": ["cash", "popularity", "reviews", "profitMonth", "profitSeason", "stockServings", "staffMorale", "supplierTrust", "avgWaitMinutes", "wastePct"], "additionalProperties": false }, "plan": { "type": "object", "properties": { "purchasing": { "enum": ["lean", "standard", "stock_up"] }, "backupSupplier": { "type": "boolean" }, "staffingHours": { "type": "integer", "minimum": 1, "maximum": 5 }, "training": { "type": "boolean" }, "priceAdjustPct": { "type": "integer", "minimum": -10, "maximum": 15 }, "promotion": { "enum": ["none", "weekday_deal", "loyalty_stamp", "local_ads"] }, "promotionBudget": { "type": "integer", "minimum": 0, "maximum": 2e3 }, "cashReserve": { "type": "integer", "minimum": 0 } }, "required": ["purchasing", "backupSupplier", "staffingHours", "training", "priceAdjustPct", "promotion", "promotionBudget", "cashReserve"], "additionalProperties": false }, "commitments": { "type": "array", "items": { "type": "object", "properties": { "id": { "type": "string" }, "kind": { "enum": ["supplier_contract", "catering_booking", "hiring", "loan", "promotion"] }, "title": { "type": "string" }, "dueMonth": { "enum": ["oct", "nov", "dec", "jan"] }, "dueWeek": { "type": "integer", "minimum": 1, "maximum": 4 }, "cashImpact": { "type": "integer" }, "capacityImpactPct": { "type": "number", "minimum": 0, "maximum": 100 }, "status": { "enum": ["open", "met", "failed", "cancelled"] } }, "required": ["id", "kind", "title", "dueMonth", "dueWeek", "cashImpact", "capacityImpactPct", "status"], "additionalProperties": false } }, "ledger": { "type": "array", "items": { "type": "object", "properties": { "id": { "type": "string" }, "month": { "enum": ["oct", "nov", "dec", "jan"] }, "week": { "type": "integer", "minimum": 1, "maximum": 4 }, "day": { "type": "integer", "minimum": 1, "maximum": 7 }, "kind": { "enum": ["revenue", "ingredients_bought", "ingredients_used", "wages", "rent", "other", "promotion", "waste", "event", "reserve"] }, "cashDelta": { "type": "integer" }, "profitDelta": { "type": "integer" }, "cause": { "type": "string" }, "sourceId": { "type": "string" } }, "required": ["id", "month", "week", "day", "kind", "cashDelta", "profitDelta", "cause"], "additionalProperties": false } }, "decisionHistory": { "type": "array", "items": { "type": "object", "properties": { "eventId": { "type": "string" }, "templateId": { "type": "string" }, "month": { "enum": ["oct", "nov", "dec", "jan"] }, "week": { "type": "integer", "minimum": 1, "maximum": 4 }, "choiceId": { "type": "string" }, "choiceLabel": { "type": "string" }, "resultSummary": { "type": "string" } }, "required": ["eventId", "templateId", "month", "week", "choiceId", "choiceLabel", "resultSummary"], "additionalProperties": false } }, "pendingDecision": { "type": "object", "properties": { "eventId": { "type": "string" }, "templateId": { "type": "string" }, "title": { "type": "string" }, "body": { "type": "string" }, "urgency": { "enum": ["info", "important", "urgent"] }, "whyNow": { "type": "string" }, "choices": { "type": "array", "items": { "type": "object", "properties": { "id": { "type": "string" }, "label": { "type": "string" }, "detail": { "type": "string" }, "hints": { "type": "array", "items": { "type": "string" } }, "enabled": { "type": "boolean" }, "disabledReason": { "type": "string" } }, "required": ["id", "label", "detail", "hints", "enabled"], "additionalProperties": false }, "minItems": 1 } }, "required": ["eventId", "templateId", "title", "body", "urgency", "whyNow", "choices"], "additionalProperties": false }, "availableAdjustments": { "type": "array", "items": { "type": "object", "properties": { "id": { "type": "string" }, "label": { "type": "string" }, "effectSummary": { "type": "string" } }, "required": ["id", "label", "effectSummary"], "additionalProperties": false } }, "monthReviews": { "type": "array", "items": { "type": "object", "properties": { "month": { "enum": ["oct", "nov", "dec", "jan"] }, "revenue": { "type": "integer" }, "profit": { "type": "integer" }, "cashStart": { "type": "integer" }, "cashEnd": { "type": "integer" }, "popularityStart": { "type": "number", "minimum": 0, "maximum": 100 }, "popularityEnd": { "type": "number", "minimum": 0, "maximum": 100 }, "reviewsStart": { "type": "number", "minimum": 1, "maximum": 5 }, "reviewsEnd": { "type": "number", "minimum": 1, "maximum": 5 }, "explanations": { "type": "array", "items": { "type": "object", "properties": { "id": { "type": "string" }, "metric": { "enum": ["cash", "profit", "reviews", "popularity", "waste", "wait"] }, "summary": { "type": "string" }, "causes": { "type": "array", "items": { "type": "object", "properties": { "label": { "type": "string" }, "amount": { "type": "number" }, "ledgerIds": { "type": "array", "items": { "type": "string" } } }, "required": ["label", "ledgerIds"], "additionalProperties": false } } }, "required": ["id", "metric", "summary", "causes"], "additionalProperties": false } }, "carriedForward": { "type": "array", "items": { "type": "object", "properties": { "id": { "type": "string" }, "kind": { "enum": ["supplier_contract", "catering_booking", "hiring", "loan", "promotion"] }, "title": { "type": "string" }, "dueMonth": { "enum": ["oct", "nov", "dec", "jan"] }, "dueWeek": { "type": "integer", "minimum": 1, "maximum": 4 }, "cashImpact": { "type": "integer" }, "capacityImpactPct": { "type": "number", "minimum": 0, "maximum": 100 }, "status": { "enum": ["open", "met", "failed", "cancelled"] } }, "required": ["id", "kind", "title", "dueMonth", "dueWeek", "cashImpact", "capacityImpactPct", "status"], "additionalProperties": false } }, "nextMonthRisks": { "type": "array", "items": { "type": "string" } } }, "required": ["month", "revenue", "profit", "cashStart", "cashEnd", "popularityStart", "popularityEnd", "reviewsStart", "reviewsEnd", "explanations", "carriedForward", "nextMonthRisks"], "additionalProperties": false }, "maxItems": 4 }, "internal": { "type": "object" } }, "required": ["contractVersion", "campaignId", "runNumber", "setup", "seed", "rngCursor", "month", "week", "day", "phase", "metrics", "commitments", "ledger", "decisionHistory", "availableAdjustments", "monthReviews", "internal"], "additionalProperties": false }, "history": { "type": "array", "items": { "type": "object", "properties": { "runId": { "type": "string" }, "savedAtIso": { "type": "string" }, "result": { "type": "object", "properties": { "campaignId": { "type": "string" }, "runNumber": { "type": "integer", "minimum": 1 }, "seed": { "type": "integer", "minimum": 0, "maximum": 4294967295 }, "setup": { "type": "object", "properties": { "contractVersion": { "const": "1.0.0" }, "situationId": { "type": "string" }, "challenge": { "enum": ["supply_inventory", "promotion_demand", "staffing_capacity", "pricing_profit", "experience_reputation"] }, "cuisineLabel": { "type": "string" }, "goal": { "enum": ["cash_stability", "service_quality", "controlled_growth", "reduce_waste", "better_reviews"] }, "constraint": { "enum": ["cash", "kitchen_capacity", "staff", "supplier_reliability", "customer_awareness"] }, "volatility": { "enum": ["steady", "variable", "unpredictable"] }, "skin": { "enum": ["food_truck", "small_restaurant", "large_restaurant"] }, "seed": { "type": "integer", "minimum": 0, "maximum": 4294967295 } }, "required": ["contractVersion", "situationId", "challenge", "cuisineLabel", "goal", "constraint", "volatility", "skin"], "additionalProperties": false }, "final": { "type": "object", "properties": { "cash": { "type": "integer" }, "popularity": { "type": "number", "minimum": 0, "maximum": 100 }, "reviews": { "type": "number", "minimum": 1, "maximum": 5 }, "profitMonth": { "type": "integer" }, "profitSeason": { "type": "integer" }, "stockServings": { "type": "integer", "minimum": 0 }, "staffMorale": { "type": "number", "minimum": 0, "maximum": 100 }, "supplierTrust": { "type": "number", "minimum": 0, "maximum": 100 }, "avgWaitMinutes": { "type": "number", "minimum": 0 }, "wastePct": { "type": "number", "minimum": 0, "maximum": 100 } }, "required": ["cash", "popularity", "reviews", "profitMonth", "profitSeason", "stockServings", "staffMorale", "supplierTrust", "avgWaitMinutes", "wastePct"], "additionalProperties": false }, "monthlyProfit": { "type": "array", "items": { "type": "object", "properties": { "month": { "enum": ["oct", "nov", "dec", "jan"] }, "profit": { "type": "integer" }, "cashEnd": { "type": "integer" } }, "required": ["month", "profit", "cashEnd"], "additionalProperties": false }, "minItems": 4, "maxItems": 4 }, "score": { "type": "object", "properties": { "total": { "type": "number", "minimum": 0, "maximum": 100 }, "reviews": { "type": "number", "minimum": 0, "maximum": 100 }, "profit": { "type": "number", "minimum": 0, "maximum": 100 }, "popularity": { "type": "number", "minimum": 0, "maximum": 100 }, "goal": { "type": "number", "minimum": 0, "maximum": 100 }, "weights": { "type": "object", "properties": { "reviews": { "type": "number", "minimum": 0, "maximum": 1 }, "profit": { "type": "number", "minimum": 0, "maximum": 1 }, "popularity": { "type": "number", "minimum": 0, "maximum": 1 }, "goal": { "type": "number", "minimum": 0, "maximum": 1 } }, "required": ["reviews", "profit", "popularity", "goal"], "additionalProperties": false }, "cappedByCashCrisis": { "type": "boolean" } }, "required": ["total", "reviews", "profit", "popularity", "goal", "weights", "cappedByCashCrisis"], "additionalProperties": false }, "goalOutcome": { "type": "object", "properties": { "achieved": { "type": "boolean" }, "headline": { "type": "string" }, "details": { "type": "array", "items": { "type": "string" } } }, "required": ["achieved", "headline", "details"], "additionalProperties": false }, "highlights": { "type": "array", "items": { "type": "string" } } }, "required": ["campaignId", "runNumber", "seed", "setup", "final", "monthlyProfit", "score", "goalOutcome", "highlights"], "additionalProperties": false } }, "required": ["runId", "result"], "additionalProperties": false } } }, "required": ["format", "contractVersion", "engineVersion", "savedAtIso", "campaign", "history"], "additionalProperties": false };

  // dist/src/validate.js
  function validState(s) {
    if (!s || s.contractVersion !== "1.0.0" || !months.includes(s.month) || ![1, 2, 3, 4].includes(s.week) || ![1, 2, 3, 4, 5, 6, 7].includes(s.day) || !["forecast", "planning", "running", "awaiting_choice", "month_review", "complete"].includes(s.phase) || !Number.isInteger(s.seed) || s.seed < 0 || s.seed > 4294967295 || !Number.isInteger(s.runNumber) || s.runNumber < 1 || !Number.isInteger(s.rngCursor) || s.rngCursor < 0 || !s.metrics || !["cash", "popularity", "reviews", "profitMonth", "profitSeason", "stockServings", "staffMorale", "supplierTrust", "avgWaitMinutes", "wastePct"].every((k) => Number.isFinite(s.metrics[k])) || ["popularity", "staffMorale", "supplierTrust", "wastePct"].some((k) => s.metrics[k] < 0 || s.metrics[k] > 100) || !Number.isInteger(s.metrics.cash) || !Number.isInteger(s.metrics.profitSeason) || !Number.isInteger(s.metrics.profitMonth) || s.metrics.stockServings < 0 || !Number.isInteger(s.metrics.stockServings) || s.metrics.reviews < 1 || s.metrics.reviews > 5 || !Array.isArray(s.commitments) || !Array.isArray(s.ledger) || !Array.isArray(s.monthReviews) || !Array.isArray(s.decisionHistory) || !Array.isArray(s.availableAdjustments) || !s.internal)
      return false;
    const i = I(s);
    if (!Number.isInteger(i.days) || i.days < 0 || i.days > 112 || !Number.isInteger(i.inventoryValue) || i.inventoryValue < 0 || i.initialStock + i.bought - i.used - i.waste !== s.metrics.stockServings || !i.streams || Object.values(i.streams).reduce((a, b2) => a + b2, 0) !== s.rngCursor || !Array.isArray(i.weeklyReviews) || !Array.isArray(i.arrivalHistory) || i.arrivalHistory.length !== i.days || !Array.isArray(i.demandHistory) || i.demandHistory.length !== i.days)
      return false;
    const canonical = create(s.setup);
    if (!canonical.ok)
      return false;
    const defaults2 = I(canonical.value);
    for (const [key, expected] of Object.entries(defaults2)) {
      const actual = i[key];
      if (typeof expected !== typeof actual || typeof expected === "number" && !Number.isFinite(actual) || Array.isArray(expected) && !Array.isArray(actual) || expected && typeof expected === "object" && (!actual || typeof actual !== "object"))
        return false;
    }
    if (!Object.values(i.streams).every((x) => Number.isInteger(x) && x >= 0) || i.queue < 0 || i.queue > 40 || i.fatigue < 0 || i.fatigue > 1 || i.costFactor <= 0 || i.capacityFactor <= 0 || i.cateringReserved < 0 || i.cateringReserved > s.metrics.stockServings || i.arrivalHistory.some((x) => !Number.isInteger(x) || x < 0) || i.demandHistory.some((x) => !Number.isFinite(x) || x < 0))
      return false;
    if (i.serviceLog !== void 0 && (!Array.isArray(i.serviceLog) || i.serviceLog.some((r, k) => !Array.isArray(r) || r.length !== 8 || r.some((v) => !Number.isInteger(v) || v < 0) || r[0] < 1 || r[0] > i.days || k > 0 && r[0] !== i.serviceLog[k - 1][0] + 1 || r[1] !== i.arrivalHistory[r[0] - 1] || r[2] > r[5] || r[2] + r[3] > r[6] || r[5] < 1 || r[7] > 1) || i.serviceLog.length > 0 && i.serviceLog.at(-1)[0] !== i.days))
      return false;
    if (i.planLog !== void 0 && (!Array.isArray(i.planLog) || i.planLog.length > 4 || i.planLog.some((r, k) => !r || !months.includes(r.month) || months.indexOf(r.month) > months.indexOf(s.month) || k > 0 && months.indexOf(r.month) <= months.indexOf(i.planLog[k - 1].month) || !r.plan || ![1, 2, 3, 4, 5].includes(r.plan.staffingHours))))
      return false;
    if (i.strategic !== void 0) {
      const x = i.strategic;
      if (!x || x.mode !== "scenario" || !Array.isArray(x.deliveryWeeks) || x.deliveryWeeks.length !== Math.ceil(i.days / 7) || x.deliveryWeeks.some((v) => v !== 0 && v !== 1) || !Number.isInteger(x.discountedOrders) || x.discountedOrders < 0 || !Number.isInteger(x.loyaltyWeeks) || x.loyaltyWeeks < 0 || x.loyaltyWeeks > Math.floor(i.days / 7) || !Number.isFinite(x.repeatIndex) || x.repeatIndex < 0 || x.repeatIndex > 100 || i.days > 0 && i.serviceLog?.length !== i.days || x.discountedOrders > (i.serviceLog ?? []).reduce((a, r) => a + r[2], 0))
        return false;
      if (x.effect && (![0, 1, 2].some((k) => x.effect.choice === s.setup.challenge + ":" + k) || x.effect.start !== 35 || x.effect.start > i.days || !Number.isInteger(x.effect.end) || x.effect.end <= x.effect.start || x.effect.end > 112))
        return false;
    }
    const monthIndex = months.indexOf(s.month), processed = monthIndex * 28 + (s.week - 1) * 7 + s.day - 1;
    if (i.days !== processed + (s.phase === "month_review" || s.phase === "complete" ? 1 : 0) || s.monthReviews.length !== monthIndex + (s.phase === "month_review" || s.phase === "complete" ? 1 : 0))
      return false;
    if (s.pendingDecision && !s.pendingDecision.choices.some((c) => c.enabled))
      return false;
    if (new Set(s.commitments.map((c) => c.id)).size !== s.commitments.length || new Set(s.decisionHistory.map((c) => c.eventId)).size !== s.decisionHistory.length)
      return false;
    if (s.phase === "awaiting_choice" !== !!s.pendingDecision || s.phase === "complete" && (i.days !== 112 || s.monthReviews.length !== 4) || ["running", "awaiting_choice", "month_review", "complete"].includes(s.phase) && !s.plan)
      return false;
    if ((i.initialStock ? 3500 : 0) + s.ledger.filter((e) => e.kind === "ingredients_bought").reduce((a, e) => a - e.cashDelta, 0) + s.ledger.filter((e) => e.kind === "ingredients_used" || e.kind === "waste").reduce((a, e) => a + e.profitDelta, 0) !== i.inventoryValue)
      return false;
    if (s.ledger.filter((e) => e.month === s.month).reduce((a, e) => a + e.profitDelta, 0) !== s.metrics.profitMonth)
      return false;
    const initial = create(s.setup);
    if (!initial.ok || initial.value.seed !== s.seed || initial.value.metrics.cash !== i.start.cash || initial.value.metrics.stockServings !== i.initialStock)
      return false;
    return s.ledger.every((e, k) => e.id === `l${k + 1}` && Number.isInteger(e.cashDelta) && Number.isInteger(e.profitDelta) && months.includes(e.month) && typeof e.cause === "string");
  }

  // dist/src/save.js
  function serialize(s, history, savedAtIso) {
    return JSON.stringify({ format: "rushhour-save", contractVersion: "1.0.0", engineVersion: "1.0.3", savedAtIso, campaign: s, history });
  }
  function deserialize(json) {
    try {
      const x = JSON.parse(json);
      if (typeof x.contractVersion !== "string" || typeof x.engineVersion !== "string")
        return err("CORRUPT_SAVE", "Missing version");
      if (x.contractVersion.split(".")[0] !== "1" || x.engineVersion.split(".")[0] !== "1")
        return err("UNSUPPORTED_VERSION", "Unsupported contract");
      const s = x.campaign;
      if (!matches(x, SaveFileSchema) || x.format !== "rushhour-save" || typeof x.savedAtIso !== "string" || !validState(s) || !Array.isArray(x.history) || !create(s.setup).ok || !Array.isArray(s.ledger) || I(s).start.cash + s.ledger.reduce((a, e) => a + e.cashDelta, 0) !== s.metrics.cash || s.ledger.reduce((a, e) => a + e.profitDelta, 0) !== s.metrics.profitSeason)
        return err("CORRUPT_SAVE", "Invalid save");
      return ok({ state: s, history: x.history });
    } catch {
      return err("CORRUPT_SAVE", "Invalid JSON or state");
    }
  }

  // dist/src/restart.js
  function restart(s, mode2) {
    if (!["retry_season", "new_version"].includes(mode2))
      return err("INVALID_SETUP", "Invalid restart mode");
    const setup = copy(s.setup);
    if (mode2 === "new_version")
      setup.seed = hash(`${s.seed}:${s.runNumber + 1}`);
    const r = create(setup);
    if (r.ok) {
      r.value.runNumber = s.runNumber + 1;
      if (I(s).strategic)
        I(r.value).strategic = { mode: "scenario", deliveryWeeks: [], discountedOrders: 0, loyaltyWeeks: 0, repeatIndex: 35 };
    }
    return r;
  }

  // dist/src/replay.js
  function replayDecision(completed, checkpoint, alternativeId, days = 7) {
    if (completed.phase !== "complete" || checkpoint.phase !== "awaiting_choice" || !checkpoint.pendingDecision)
      return wrong();
    const c = checkpoint.pendingDecision, record = completed.decisionHistory.find((d) => d.eventId === c.eventId);
    if (!record || completed.campaignId !== checkpoint.campaignId || completed.seed !== checkpoint.seed || completed.runNumber !== checkpoint.runNumber || Boolean(I(completed).strategic) !== Boolean(I(checkpoint).strategic) || JSON.stringify(completed.setup) !== JSON.stringify(checkpoint.setup) || !validState(checkpoint) || record.templateId !== c.templateId)
      return err("INVALID_SETUP", "Use a saved pre-choice checkpoint from this completed run.");
    if (!Number.isInteger(days) || days < 1 || days > 7)
      return err("INVALID_PLAN", "Compare between one and seven operating days.");
    if (alternativeId === record.choiceId || !c.choices.some((x) => x.id === alternativeId && x.enabled))
      return err("UNKNOWN_CHOICE", "Choose a different option that was enabled at the checkpoint.");
    const horizon = Math.min(days, 28 - I(checkpoint).days % 28, 112 - I(checkpoint).days);
    function branch(choiceId) {
      let r = engine.resolveChoice(checkpoint, c.eventId, choiceId);
      if (!r.ok)
        return r;
      let s = r.value;
      let n = 0;
      const observations = [];
      const followups = [];
      while (n < horizon && s.phase !== "month_review" && s.phase !== "complete") {
        if (s.phase === "awaiting_choice") {
          const d = s.pendingDecision;
          const chosen = d.choices.find((x) => x.enabled && x.id === "hold") ?? d.choices.find((x) => x.enabled);
          if (!chosen)
            return err("UNKNOWN_CHOICE", "No enabled follow-up option");
          const next2 = engine.resolveChoice(s, d.eventId, chosen.id);
          if (!next2.ok)
            return next2;
          s = next2.value;
          followups.push(`${d.title}: ${chosen.label}`);
          continue;
        }
        const next = engine.advance(s, { until: "next_day" });
        if (!next.ok)
          return next;
        s = next.value.state;
        n += next.value.snapshots.length;
        observations.push(...next.value.snapshots);
      }
      return ok({ choiceId, label: c.choices.find((x) => x.id === choiceId).label, daysSimulated: n, cashChange: s.metrics.cash - checkpoint.metrics.cash, profitChange: s.metrics.profitSeason - checkpoint.metrics.profitSeason, reviews: s.metrics.reviews, averageDailyWait: n ? observations.reduce((a, x) => a + x.waitMinutes, 0) / n : null, walkaways: observations.reduce((a, x) => a + x.departures.filter((d) => d.reaction === "left_waiting").reduce((y, d) => y + d.count, 0), 0), stock: s.metrics.stockServings, mission: getMissionProgress(s), followups });
    }
    const recorded = branch(record.choiceId);
    if (!recorded.ok)
      return recorded;
    const alternative = branch(alternativeId);
    if (!alternative.ok)
      return alternative;
    return ok({ eventTitle: c.title, recordedOption: recorded.value, alternative: alternative.value, horizonDays: horizon, assumptions: "Both branches start from the supplied pre-choice checkpoint and its random-stream state. Subsequent decisions use Hold (or first enabled option); no extra adjustments or new monthly plan. Ends after at most seven days or at month-end. This is a controlled simulated comparison, not the actual historical outcome or a guaranteed real-world result." });
  }

  // dist/src/assessment.js
  var money = (n) => `${n < 0 ? "-" : ""}$${Math.abs(n).toLocaleString("en-US")}`;
  var round2 = (n, d = 1) => Number(n.toFixed(d));
  var sum2 = (a) => a.reduce((x, y) => x + y, 0);
  function getBusinessHealth(s) {
    const i = I(s), m = s.metrics, days = i.days, entries = s.ledger, rev = sum2(entries.filter((e) => e.kind === "revenue").map((e) => e.profitDelta)), profit = m.profitSeason, margin = rev > 0 ? round2(profit / rev * 100) : null;
    const coverage = i.serviceLog?.length ?? 0, full = coverage === days && days > 0, log = i.serviceLog ?? [], walked = sum2(log.map((r) => r[3])), served = sum2(log.map((r) => r[2])), stockouts = sum2(log.map((r) => r[7])), overloaded = log.filter((r) => r[6] > r[5]).length;
    const mission = getMissionProgress(s), score = getScore(s), weights = score.weights;
    const scoreParts = ["reviews", "profit", "popularity", "goal"].map((key) => ({ id: key, label: { reviews: "Customer reviews", profit: "Profit margin", popularity: "Popularity growth", goal: "Mission performance" }[key], componentScore: score[key], weightPct: weights[key] * 100, points: score[key] * weights[key], maximumPoints: weights[key] * 100 }));
    const uncapped = sum2(scoreParts.map((r) => r.points));
    const strengths = [], risks = [];
    if (days > 0) {
      if (profit > 0)
        strengths.push(`Earned ${money(profit)} in recognized profit.`);
      else if (profit < 0)
        risks.push(`Recorded a ${money(-profit)} season-to-date loss. Review the cost of stock, wages, and sales revenue.`);
      if (m.cash > i.start.cash)
        strengths.push(`Cash increased from ${money(i.start.cash)} to ${money(m.cash)}.`);
      if (m.reviews > i.start.reviews)
        strengths.push(`Customer rating improved by ${round2(m.reviews - i.start.reviews)} stars.`);
      if (m.avgWaitMinutes > b.goalThresholds.wait)
        risks.push(`Average wait is ${m.avgWaitMinutes} minutes. Long waits can discourage customers and reduce future demand.`);
      if (m.reviews < i.start.reviews)
        risks.push(`Rating fell from ${i.start.reviews.toFixed(1)} to ${m.reviews.toFixed(1)}. Check service, stock and prices before investing in growth.`);
      if (m.wastePct > b.goalThresholds.waste)
        risks.push(`Waste reached ${m.wastePct}%. Excess purchases can reduce profit and tie up cash.`);
      if (i.crisis)
        risks.push("A month ended below zero cash; the original season score cap applies.");
      else if (i.minCash < b.goalThresholds.reserve)
        risks.push(`Cash fell as low as ${money(i.minCash)}; there was little protection for bills.`);
      if (m.staffMorale < 50)
        risks.push(`Staff morale is ${round2(m.staffMorale)}/100. Overload and fatigue can constrain future service.`);
      if (i.util / days > b.goalThresholds.utilisation)
        risks.push(`Average workload is ${round2(100 * i.util / days)}% of capacity. More customers do not automatically mean more completed orders.`);
    }
    const weeklyEvidence = entries.filter((e) => e.cause.startsWith("Weekly service:")).map((e) => ({ month: e.month, week: e.week, description: e.cause, ledgerId: e.id }));
    const costBreakdown = ["wages", "ingredients_used", "waste", "rent", "promotion", "other", "event"].map((kind) => {
      const relevant = entries.filter((e) => e.kind === kind && e.profitDelta < 0);
      return { kind, label: { wages: "Staff wages", ingredients_used: "Ingredients used", waste: "Discarded ingredients", rent: "Rent", promotion: "Promotion", other: "Other expenses", event: "Event expenses" }[kind], amount: -sum2(relevant.map((e) => e.profitDelta)), ledgerIds: relevant.map((e) => e.id) };
    }).filter((r) => r.amount > 0).sort((a, z) => z.amount - a.amount);
    const operatingEvidence = months.map((month, index) => {
      const r = log.filter((x) => Math.floor((x[0] - 1) / 28) === index), review2 = s.monthReviews.find((x) => x.month === month);
      return { month, daysRecorded: r.length, averageWait: r.length ? round2(sum2(r.map((x) => x[4])) / r.length) : null, overloadedDays: r.length ? r.filter((x) => x[6] > x[5]).length : null, stockoutDays: r.length ? sum2(r.map((x) => x[7])) : null, walkaways: r.length ? sum2(r.map((x) => x[3])) : null, regularOrdersServed: r.length ? sum2(r.map((x) => x[2])) : null, profit: review2?.profit ?? (s.month === month ? m.profitMonth : null), cashEnd: review2?.cashEnd ?? null, startingPlan: copy(i.planLog?.find((x) => x.month === month)?.plan ?? null) };
    }).filter((r) => r.daysRecorded || r.profit !== null);
    const advice = mission.criteria.filter((r) => r.met === false || r.met === null).map((r) => ({ reason: r.label, action: r.action }));
    if (days && profit < 0)
      advice.push({ reason: "Profitability", action: "Compare price, completed sales and actual wages before increasing expenses." });
    if (days && m.avgWaitMinutes > b.goalThresholds.wait && !advice.some((x) => x.reason === "Season-average wait"))
      advice.push({ reason: "Customer experience", action: "Check peak-day workload and stock coverage; more capacity costs wages, so target the busiest months." });
    if (!advice.length)
      advice.push({ reason: "Maintain performance", action: "Keep monitoring demand, cash and service; compare another plan to explore the trade-offs." });
    return { daysCompleted: days, financial: { status: days === 0 ? "not_started" : i.crisis ? "cash_crisis" : profit > 0 ? "profitable" : profit === 0 ? "break_even" : "loss_making", startingCash: i.start.cash, cash: m.cash, cashChange: m.cash - i.start.cash, lowestCash: i.minCash, profit, revenue: rev, marginPct: margin, profitableMonths: s.monthReviews.filter((r) => r.profit > 0).length, completedMonths: s.monthReviews.length, inventoryCarryingValue: i.inventoryValue, costBreakdown, cashVsProfit: "Stock purchases use cash now but become expenses when consumed or discarded. Deposits may arrive before revenue is recognized." }, operations: { averageWorkloadPct: days ? round2(i.util / days * 100) : null, wastePct: days ? m.wastePct : null, staffMorale: m.staffMorale, supplierTrust: m.supplierTrust, stock: m.stockServings }, customer: { startingReviews: i.start.reviews, reviews: m.reviews, reviewChange: round2(m.reviews - i.start.reviews), averageWait: days ? m.avgWaitMinutes : null, regularOrdersServed: full ? served : null, walkaways: full ? walked : null, stockoutDays: full ? stockouts : null, overloadedDays: full ? overloaded : null, daysRecorded: coverage, coverageNote: full ? "Complete daily service log. Counts exclude separate group and catering orders." : "Daily service counts unavailable for all elapsed days, for example in a legacy save. Partial monthly logs are labelled." }, growth: { startingPopularity: i.start.popularity, popularity: m.popularity, change: round2(m.popularity - i.start.popularity), arrivals: sum2(i.arrivalHistory) }, mission, score: days ? { total: score.total, displayScore: Math.round(score.total), parts: scoreParts, uncappedTotal: uncapped, capDeduction: Math.max(0, uncapped - score.total), cashCrisisCap: score.cappedByCashCrisis, provisional: s.phase !== "complete" } : null, strengths, risks, advice, weeklyEvidence, monthly: operatingEvidence };
  }
  function getSeasonAssessment(s) {
    if (s.phase !== "complete")
      return wrong();
    const health = getBusinessHealth(s), mission = health.mission;
    const heading = businessHeadline(s);
    const summary = mission.achieved ? `${heading}. You met all of your selected mission targets.` : `${heading}. ${mission.summary} Financial results and mission achievement are separate: missing a mission does not automatically mean your restaurant failed.`;
    const lessons = mission.criteria.filter((r) => r.met === false).map((r) => ({ topic: r.label, observation: r.display, implication: r.meaning, nextSeason: r.action }));
    if (!lessons.length)
      lessons.push({ topic: "Maintain your strengths", observation: mission.summary, implication: "Strong results depend on balancing operating capacity, cost and customer experience.", nextSeason: health.advice[0].action });
    return ok({ headline: heading, summary, missionLabel: mission.achieved ? "Mission achieved" : mission.status === "partly_achieved" ? "Mission partly achieved" : "Mission incomplete", ...health, lessons, decisionEvidence: copy(s.decisionHistory), note: "Recorded observations explain what happened. They do not establish what would have happened under another decision; use a controlled replay for that." });
  }

  // dist/src/guidance.js
  var round3 = (x) => Math.round(x);
  function estimatedArrivals(s) {
    const p = s.plan, i = I(s);
    let weight = b.days[s.day - 1];
    if (s.setup.situationId === "sta_weekend")
      weight *= s.day >= 5 ? 1.2 : (1 - 0.57 * 1.2) / 0.43;
    const promo = p.promotion === "local_ads" ? b.localAdsLift : p.promotion === "loyalty_stamp" ? b.loyaltyLift[s.week - 1] : p.promotion === "weekday_deal" && s.day <= 4 ? b.weekdayDealLift : 0;
    return demand(s) * weight * (1 + promo * Math.min(1, p.promotionBudget / b.promoFullBudget) * (s.setup.situationId === "pro_discount_habit" ? 1.2 : 1) + (i.promoUntil > i.days ? 0.1 : 0)) * (s.setup.situationId === "pro_quiet_weekdays" && s.day <= 4 ? 0.75 : 1) * demandMultiplier(s);
  }
  function previewPlan(state, plan) {
    const planning = state.phase === "forecast" ? engine.beginPlanning(state) : state.phase === "planning" ? ok(state) : wrong();
    if (!planning.ok)
      return planning;
    const submitted = engine.submitMonthlyPlan(planning.value, plan);
    if (!submitted.ok)
      return submitted;
    const s = submitted.value, i = I(s), p = s.plan, v = vols.indexOf(s.setup.volatility), delay = (s.setup.situationId === "sup_unreliable" ? b.supplierDelay[1] : b.supplierDelay[0]) * b.supplierVolatility[v] * (i.backup ? b.backupDelayMultiplier : 1) * delayMultiplier(s);
    const weeks = [];
    let totalWages = 0, totalAgreementFees = 0;
    for (let w = 1; w <= 4; w++) {
      const ws = copy(s);
      ws.week = w;
      const wi = I(ws);
      wi.days = I(s).days + (w - 1) * 7;
      let expected = 0, capacity = 0, peak = 0, peakDay = "Mon";
      for (let day = 1; day <= 7; day++) {
        ws.day = day;
        wi.days = I(s).days + (w - 1) * 7 + day - 1;
        const d = estimatedArrivals(ws), c = dailyCapacity(ws);
        expected += d;
        capacity += c;
        if (d / c > peak) {
          peak = d / c;
          peakDay = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][day - 1];
        }
      }
      const catering = s.commitments.filter((c) => c.kind === "catering_booking" && c.status === "open" && c.dueMonth === s.month && c.dueWeek === w).reduce((a, c) => a + round3(c.capacityImpactPct * b.capacity / 100), 0);
      wi.days = I(s).days + (w - 1) * 7;
      const target = round3(Math.max(minimumStock(ws), demand(ws) * b.cover[["lean", "standard", "stock_up"].indexOf(p.purchasing)]) + catering);
      wi.days = I(s).days + w * 7;
      totalAgreementFees += weeklyFee(ws);
      const wages = round3(b.wages * b.wageFactors[p.staffingHours - 1] * i.wageFactor * wageMultiplier(ws)) + (i.tempUntil >= I(s).days + w * 7 ? b.tempWeeklyWages : 0);
      totalWages += wages;
      weeks.push({ week: w, expectedMeals: round3(expected), lowerDemand: round3(expected * (1 - b.sigma[v])), upperDemand: round3(expected * (1 + b.sigma[v])), capacityMeals: capacity, loadPct: round3(100 * expected / capacity), peakDay, peakLoadPct: round3(peak * 100), stockTargetMeals: target, cateringReservedMeals: catering, wages });
    }
    const first = weeks[0];
    const unit = cost(s);
    const order = Math.max(0, first.stockTargetMeals - s.metrics.stockServings);
    let affordable = Math.min(order, Math.max(0, Math.floor((spend(s) + 0.5) / unit)));
    while (affordable > 0 && round3(affordable * unit) > spend(s))
      affordable--;
    const warnings = [];
    if (weeks.some((w) => w.peakLoadPct > 100))
      warnings.push("On at least one busy day, expected customer demand exceeds kitchen capacity. Longer queues and lost orders are possible.");
    if (weeks.some((w) => w.stockTargetMeals - w.cateringReservedMeals < w.expectedMeals))
      warnings.push("The inventory target is below estimated regular demand in at least one week. Carryover stock may help, but shortages are possible.");
    if (affordable < order)
      warnings.push("Available cash after the reserve cannot fund the entire first-week stock target.");
    if (delay >= 0.15)
      warnings.push("Delivery delays are a material risk; consider backup supply or a stock buffer.");
    if (p.promotion === "weekday_deal")
      warnings.push("Weekday orders receive a 10% discount, even if your promotion budget is small.");
    if (p.promotionBudget > b.promoFullBudget && p.promotion !== "none")
      warnings.push("Promotion budget above $1,000 does not raise modeled demand lift.");
    if (p.training)
      warnings.push("Training is paid now but its capacity and quality benefits begin after the training month.");
    if (p.cashReserve > 0)
      warnings.push("Your reserve protects discretionary spending, not mandatory rent or payroll.");
    if (s.metrics.cash < totalWages + b.rent + b.fixed)
      warnings.push("Cash after upfront spending is below the month\u2019s estimated fixed bills and wages; incoming sales will be important.");
    if (mode(s) && s.setup.challenge === "pricing_profit" && i.days >= 35 && i.days < 63)
      warnings.push("Competitor pressure reduces regular demand by 10% until operating day 63; any chosen response is applied on top.");
    if (strategicCommitment(s)?.daysRemaining)
      warnings.push(`Active agreement: ${strategicCommitment(s).detail}`);
    return ok({ month: s.month, upfrontCost: state.metrics.cash - s.metrics.cash, cashAfterUpfront: s.metrics.cash, spendableCashAfterUpfront: spend(s), reserve: p.cashReserve, menuPrice: Number((b.ticket * (1 + p.priceAdjustPct / 100)).toFixed(2)), ingredientUnitCost: Number(unit.toFixed(2)), deliveryDelayRiskPct: round3(delay * 100), estimatedMonthlyWages: totalWages, estimatedAgreementFees: totalAgreementFees, activeAgreement: strategicCommitment(s), monthlyRent: b.rent, otherFixedCosts: b.fixed, firstWeekStock: { targetMeals: first.stockTargetMeals, plannedPurchaseMeals: order, affordablePurchaseMeals: affordable, estimatedPurchaseCost: round3(affordable * unit) }, weeks, warnings, mission: getMissionProgress(state), missionImplications: mode(state) ? getMissionProgress(state).criteria.map((c) => `${c.label}: ${c.action}`) : planMissionNotes(state, weeks, delay, affordable < order), assumptions: "Planning estimates hold current popularity, fatigue and operating settings constant, assume no new event or delay, and exclude queue carryover. Demand band is \xB1 one configured shock standard deviation, not a guaranteed range. Stock target uses base demand (and any active minimum allocation), not promotion lift. Menu price is the plan base before any strategic or weekday discount. Actual results vary." });
  }
  function planMissionNotes(state, weeks, delay, shortCash) {
    const notes = [];
    const goal = state.setup.goal, over = weeks.some((w) => w.peakLoadPct > 100), short = weeks.some((w) => w.stockTargetMeals - w.cateringReservedMeals < w.expectedMeals);
    if (goal === "service_quality" || goal === "better_reviews") {
      if (over)
        notes.push("Your service or rating mission is exposed to busy-day overload. Compare a higher staffing level.");
      if (short || delay >= 0.15)
        notes.push("Stock shortages could reduce ratings. Compare coverage and backup supply.");
    }
    if (goal === "controlled_growth" && over)
      notes.push("Your growth mission also requires manageable workload. Compare capacity before adding promotion.");
    if (goal === "reduce_waste") {
      notes.push("Waste is measured across all purchased and starting stock. Compare excess inventory against expected demand without sacrificing reviews.");
    }
    if (goal === "cash_stability") {
      notes.push("The mission measures the lowest actual cash balance, not just the reserve setting. Mandatory costs can still reduce cash below the target.");
      if (shortCash)
        notes.push("The first stock purchase is cash-constrained; review upfront commitments.");
    }
    return notes.length ? notes : ["No specific mission warning from these estimates. Demand shocks and events may still change the outcome."];
  }
  function previewChoice(state, choiceId) {
    if (state.phase !== "awaiting_choice" || !state.pendingDecision)
      return wrong();
    const c = state.pendingDecision.choices.find((x) => x.id === choiceId);
    if (!c)
      return err("UNKNOWN_CHOICE", "Unknown option");
    if (!c.enabled)
      return err("UNKNOWN_CHOICE", c.disabledReason ?? "Unavailable option");
    const resolved = engine.resolveChoice(state, state.pendingDecision.eventId, choiceId);
    if (!resolved.ok)
      return resolved;
    return ok({ choiceId, tradeoff: tradeoff(state, state.pendingDecision.templateId, c.label, state.pendingDecision.whyNow.startsWith("Opening situation."), choiceId), immediate: changes(state, resolved.value), activeAgreement: strategicCommitment(resolved.value), newCommitments: copy(resolved.value.commitments.filter((x) => !state.commitments.some((y) => y.id === x.id))), summary: resolved.value.decisionHistory.at(-1).resultSummary, missionBefore: getMissionProgress(state), missionAfter: getMissionProgress(resolved.value), assumptions: "Exact immediate effect of this choice on a copy of the current state. Does not advance time or reveal future random events; later outcomes depend on subsequent decisions and demand." });
  }
  function getBriefing(state) {
    const x = briefing(state.setup.situationId);
    return { ...copy(x), goal: mode(state) ? getMissionProgress(state).title : goalHelp[state.setup.goal], mission: mode(state) ? getMissionProgress(state).title : x.mission, constraint: constraintHelp[state.setup.constraint], volatility: volatilityHelp[state.setup.volatility], metrics: copy(state.metrics), missionProgress: getMissionProgress(state) };
  }
  function getReviewGuide(state) {
    const r = state.monthReviews.at(-1);
    if (!r)
      return void 0;
    const i = I(state), month = months.indexOf(r.month), start = month * 28, end = start + 28;
    const demand2 = i.arrivalHistory.slice(start, end).reduce((a, x) => a + x, 0);
    const entries = state.ledger.filter((x) => x.month === r.month);
    const costs = entries.filter((x) => x.profitDelta < 0).reduce((a, x) => a - x.profitDelta, 0);
    return { month: r.month, customersArrived: demand2, revenue: r.revenue, recognizedExpenses: costs, profit: r.profit, cashChange: r.cashEnd - r.cashStart, reviewChange: Number((r.reviewsEnd - r.reviewsStart).toFixed(1)), popularityChange: Number((r.popularityEnd - r.popularityStart).toFixed(2)), cashVsProfit: "Stock purchases reduce cash immediately but are recognized as expenses when ingredients are used or discarded. Deposits may arrive before revenue is recognized.", decisions: copy(state.decisionHistory.filter((d) => d.month === r.month)), explanations: copy(r.explanations), commitments: copy(r.carriedForward), nextMonthRisks: copy(r.nextMonthRisks), missionProgress: getMissionProgress(state), note: "These are observed results, not estimates of what would have happened under another decision." };
  }
  function getNextStep(state) {
    const phase = state.phase;
    switch (phase) {
      case "forecast":
        return { title: "Understand the month", body: "Read the demand outlook and any upcoming commitments. Your task is to prepare, not predict every surprise.", action: "Open monthly planning" };
      case "planning":
        return { title: "Build your operating plan", body: "Start with expected demand and busy-day capacity. Compare wages, inventory coverage and spendable cash before confirming. You can change the plan until you submit it.", action: "Preview and confirm plan" };
      case "running":
        return { title: "Watch your restaurant operate", body: "Advance a day or a week. Watch customers waiting, ingredients running low and available cash. Use offered adjustments if the plan needs a change.", action: "Advance time" };
      case "awaiting_choice":
        return { title: "Make a trade-off", body: "Read why this situation matters, compare the options and check their immediate effects. There is no single best choice in every situation.", action: "Choose a response" };
      case "month_review":
        return { title: "Learn from the month", body: "Compare revenue, profit and cash. Review what changed and the commitments that carry forward. Use these results to prepare your next plan.", action: "Continue campaign" };
      case "complete":
        return { title: "Review your season", body: "Review your scenario or sandbox goal and score breakdown. Retry the same season to explore a different strategy under the same starting seed.", action: "View results" };
    }
  }
  function comparePlans(state, first, second) {
    const a = previewPlan(state, first);
    if (!a.ok)
      return a;
    const z = previewPlan(state, second);
    if (!z.ok)
      return z;
    return ok({ first: a.value, second: z.value, delta: { upfrontCost: z.value.upfrontCost - a.value.upfrontCost, estimatedMonthlyWages: z.value.estimatedMonthlyWages - a.value.estimatedMonthlyWages, firstWeekCapacity: z.value.weeks[0].capacityMeals - a.value.weeks[0].capacityMeals, firstWeekStockPurchase: z.value.firstWeekStock.estimatedPurchaseCost - a.value.firstWeekStock.estimatedPurchaseCost }, note: "Comparisons are planning estimates, not guaranteed outcome predictions." });
  }
  var guidance = { comparePlans, replayDecision, getMissionProgress, getBusinessHealth, getSeasonAssessment, getBriefing, previewPlan, previewChoice, getReviewGuide, getNextStep, getGlossary: () => copy(glossary), getPlanningHelp: () => copy(planningHelp) };

  // dist/src/strategic.js
  var defaults = { supply_inventory: ["reduce_waste", "supplier_reliability"], staffing_capacity: ["service_quality", "staff"], promotion_demand: ["controlled_growth", "customer_awareness"], pricing_profit: ["cash_stability", "cash"], experience_reputation: ["better_reviews", "kitchen_capacity"] };
  function createCampaign(setup) {
    if (!setup || !defaults[setup.challenge] || !objectives[setup.situationId])
      return err("INVALID_SETUP", "Unknown scenario");
    const [goal, constraint] = defaults[setup.challenge];
    const r = create({ ...setup, goal, constraint });
    if (r.ok)
      I(r.value).strategic = { mode: "scenario", deliveryWeeks: [], discountedOrders: 0, loyaltyWeeks: 0, repeatIndex: 35 };
    return r;
  }
  function getScenarioCatalog() {
    return engine.getCatalog().situations.map((s) => ({ ...s, objectiveTitle: objectives[s.id].title, learningObjective: objectives[s.id].lesson, criteria: copy(objectives[s.id].rules), dashboardFocus: copy(objectives[s.id].focus) }));
  }
  function getDashboard(s) {
    const health = getBusinessHealth(s);
    const objective = mode(s) ? objectives[s.setup.situationId] : null;
    return { mode: mode(s) ? "scenario" : "sandbox", scenarioId: s.setup.situationId, mission: getMissionProgress(s), dashboardFocus: objective?.focus ?? ["cash", "profit", "reviews", "wait"], lesson: objective?.lesson ?? "Explore your chosen management goal", cash: s.metrics.cash, profitMonth: s.metrics.profitMonth, profitSeason: s.metrics.profitSeason, metrics: copy(s.metrics), activeAgreement: strategicCommitment(s), highlights: [...health.risks.slice(0, 2), ...health.strengths.slice(0, 1)], health };
  }
  function getManagementProfile(s) {
    const plans = I(s).planLog ?? [], n = plans.length;
    if (!n)
      return { label: "Not enough planning evidence", evidence: [] };
    const avg = (f) => plans.reduce((a, r) => a + f(r.plan), 0) / n;
    const staffing = avg((p) => p.staffingHours), marketing = avg((p) => p.promotion === "none" ? 0 : p.promotionBudget), lean = avg((p) => Number(p.purchasing === "lean")), backup = avg((p) => Number(p.backupSupplier)), training = avg((p) => Number(p.training));
    const label = marketing >= 600 ? "Growth-oriented" : lean >= 0.5 && staffing <= 3 ? "Cost-focused" : staffing >= 4 && training > 0 ? "Service-capacity focused" : backup >= 0.5 ? "Supply-risk focused" : "Balanced or adaptive";
    return { label, evidence: [`Mean planned staffing ${staffing.toFixed(1)}/5`, `${Math.round(lean * n)} of ${n} plans used lean purchasing`, `${Math.round(backup * n)} of ${n} plans requested backup supply`, `Mean planned marketing $${Math.round(marketing)}`], note: "Describes recorded monthly planning choices, not a personality type or optimal strategy." };
  }
  var strategic = { createCampaign, getScenarioCatalog, getDashboard, getManagementProfile, getSeasonAssessment: (s) => {
    const r = getSeasonAssessment(s);
    return r.ok ? { ok: true, value: { ...r.value, managementProfile: getManagementProfile(s), activeAgreement: strategicCommitment(s), learningObjective: mode(s) ? objectives[s.setup.situationId].lesson : void 0 } } : r;
  }, getActiveAgreement: strategicCommitment };

  // dist/src/index.js
  var engine = {
    contractVersion: "1.0.0",
    engineVersion: "1.0.3",
    getCatalog: () => copy(catalog),
    createCampaign: create,
    getForecast(s) {
      return { month: s.month, role: text.forecastRoles[months.indexOf(s.month)], demandOutlook: ["low", "growing", "peak", "slowing"][months.indexOf(s.month)], expectedLoadPct: Math.round(b.demand * (b.season[months.indexOf(s.month)].reduce((a, z) => a + z, 0) / 4) * (b.popularityBase + b.popularityMultiplier * s.metrics.popularity / 100) / (b.capacity * I(s).capacityFactor * (activeTraining(s) ? b.trainingCapacityMultiplier : 1)) * 100), knownEvents: text.forecastEvents[months.indexOf(s.month)].slice(0, s.setup.volatility === "unpredictable" ? 1 : 2), risks: [...strategicCommitment(s)?.daysRemaining ? [strategicCommitment(s).detail] : [], getMissionProgress(s).summary, ...getMissionProgress(s).criteria.map((c) => c.display), ...s.metrics.supplierTrust < 65 && !I(s).backup ? ["Supplier relationship is weak; delayed deliveries can leave you short of ingredients."] : [], ...s.metrics.cash < b.goalThresholds.reserve ? ["Cash is low; check upcoming payroll, rent and stock costs."] : [], ...s.metrics.avgWaitMinutes > b.goalThresholds.wait ? ["Customers have waited longer than 15 minutes on average this season; check peak-day staffing."] : [], ...s.month === "dec" ? ["Holiday demand can exceed daily kitchen capacity even when the weekly average looks manageable."] : [], ...s.month === "jan" ? ["Demand slows after the holidays; review purchasing and staffing before committing cash."] : []], commitmentsDue: copy(s.commitments.filter((c) => c.status === "open" && c.dueMonth === s.month)), reliability: { steady: "high", variable: "medium", unpredictable: "low" }[s.setup.volatility] };
    },
    beginPlanning(s) {
      return s.phase === "forecast" ? ok({ ...copy(s), phase: "planning" }) : wrong();
    },
    submitMonthlyPlan(s, p) {
      var _a;
      if (s.phase !== "planning")
        return wrong();
      if (!p || !["lean", "standard", "stock_up"].includes(p.purchasing) || ![1, 2, 3, 4, 5].includes(p.staffingHours) || !["none", "weekday_deal", "loyalty_stamp", "local_ads"].includes(p.promotion) || typeof p.training !== "boolean" || typeof p.backupSupplier !== "boolean" || !Number.isInteger(p.priceAdjustPct) || p.priceAdjustPct < -10 || p.priceAdjustPct > 15 || !Number.isInteger(p.promotionBudget) || p.promotionBudget < 0 || p.promotionBudget > 2e3 || !Number.isInteger(p.cashReserve) || p.cashReserve < 0 || p.cashReserve > Math.max(0, s.metrics.cash))
        return err("INVALID_PLAN", "Invalid monthly plan");
      s = copy(s);
      s.plan = copy(p);
      if (((mode(s) ? p.backupSupplier || I(s).backup : p.backupSupplier && !I(s).backup) ? b.backupFee : 0) + (p.training ? b.trainingCost : 0) + (p.promotion === "none" ? 0 : p.promotionBudget) > spend(s))
        return err("INVALID_PLAN", "Insufficient spendable cash");
      I(s).backup = p.backupSupplier || I(s).backup;
      if (I(s).backup)
        ledger(s, "other", -b.backupFee, -b.backupFee, "Backup supplier");
      if (p.training) {
        ledger(s, "other", -b.trainingCost, -b.trainingCost, "Training");
        if (!I(s).training)
          I(s).trainingMonth = months.indexOf(s.month);
        I(s).training = true;
      }
      if (p.promotion !== "none")
        ledger(s, "promotion", -p.promotionBudget, -p.promotionBudget, "Promotion");
      I(s).adjustmentUsed = [];
      ((_a = I(s)).planLog ?? (_a.planLog = [])).push({ month: s.month, plan: copy(p) });
      s.phase = "running";
      return ok(s);
    },
    advance(s, r) {
      if (s.phase !== "running")
        return wrong();
      if (!r || !["next_day", "next_week", "next_stop"].includes(r.until))
        return err("INVALID_PLAN", "Invalid advance");
      s = copy(s);
      const snapshots = [];
      let stoppedBecause = "day_done";
      do {
        const snap = step(s);
        snapshots.push(snap);
        const end = s.day === 7 && s.week === 4;
        if (end) {
          review(s);
          stoppedBecause = "month_review";
          break;
        }
        card(s);
        if (s.day === 7) {
          s.day = 1;
          s.week = s.week + 1;
          stoppedBecause = "week_done";
        } else {
          s.day = s.day + 1;
          stoppedBecause = "day_done";
        }
        if (s.phase === "awaiting_choice") {
          stoppedBecause = "decision";
          break;
        }
        if (r.until === "next_day" || r.until === "next_week" && snap.day === 7)
          break;
      } while (s.phase === "running");
      const observations = [];
      s.availableAdjustments = [];
      if (s.phase === "running") {
        const i = I(s);
        if (s.metrics.avgWaitMinutes > 20 && !i.adjustmentUsed.includes("extra_staff") && s.plan.staffingHours < 5) {
          s.availableAdjustments.push({ id: "extra_staff", label: "Add staffing", effectSummary: "Increase staffing one level; weekly wages increase." });
          observations.push({ id: `o${i.days}_wait`, month: s.month, week: s.week, text: `Season-average wait is ${s.metrics.avgWaitMinutes} minutes. More staff may help on upcoming busy days, but wages rise.`, severity: "warning", adjustmentId: "extra_staff" });
        }
        if (s.metrics.stockServings < 30 && spend(s) >= 50 && !i.adjustmentUsed.includes("top_up")) {
          s.availableAdjustments.push({ id: "top_up", label: "Top up stock", effectSummary: "Buy up to $300 of stock without spending reserve." });
          observations.push({ id: `o${i.days}_stock`, month: s.month, week: s.week, text: `Only ${s.metrics.stockServings} servings remain in stock, including any reserved stock. A top-up uses cash but can reduce shortages.`, severity: "warning", adjustmentId: "top_up" });
        }
      }
      return ok({ state: s, snapshots, observations, stoppedBecause });
    },
    applyAdjustment(s, id) {
      if (s.phase !== "running")
        return wrong();
      if (!s.availableAdjustments.some((x) => x.id === id))
        return err("UNKNOWN_ADJUSTMENT", `Unavailable adjustment ${id}`);
      s = copy(s);
      if (id === "extra_staff")
        s.plan.staffingHours = Math.min(5, s.plan.staffingHours + 1);
      else if (id === "top_up")
        buy(s, Math.floor(300 / cost(s)), "Mid-month stock top-up", 300);
      else
        return err("UNKNOWN_ADJUSTMENT", "Unknown adjustment");
      I(s).adjustmentUsed.push(id);
      s.availableAdjustments = s.availableAdjustments.filter((x) => x.id !== id);
      return ok(s);
    },
    resolveChoice,
    continueToNextMonth(s) {
      if (s.phase !== "month_review")
        return wrong();
      s = copy(s);
      if (s.month === "jan") {
        s.phase = "complete";
        return ok(s);
      }
      s.month = months[months.indexOf(s.month) + 1];
      s.week = 1;
      s.day = 1;
      s.phase = "forecast";
      s.metrics.profitMonth = 0;
      I(s).monthStart = copy(s.metrics);
      I(s).monthEvents = 0;
      delete s.plan;
      return ok(s);
    },
    getSeasonResult,
    summarizeRun(s, savedAtIso) {
      const r = engine.getSeasonResult(s);
      return r.ok ? ok({ runId: `${s.campaignId}_${s.runNumber}`, savedAtIso, result: r.value }) : r;
    },
    restart,
    serialize,
    deserialize
  };
  return __toCommonJS(index_exports);
})();
