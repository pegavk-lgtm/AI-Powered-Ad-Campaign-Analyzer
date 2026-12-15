// Mirror of sample.csv so the dashboard also works without a web server.
const sampleCSV = `Date,Campaign,Spend,Impressions,Clicks,Conversions,Platform,Audience,Goal,Revenue
2026-06-01,Brand Search,61,3333,111,6,Facebook,Returning visitors,Sales,192
2026-06-01,Summer Sale,61,3984,67,3,Instagram,New customers,Sales,114
2026-06-01,Retargeting,51,2257,80,5,Facebook,Returning visitors,Sales,150
2026-06-01,Product Launch,33,2714,56,2,Pinterest,New customers,Leads,50
2026-06-01,Social Prospecting,26,4267,50,1,Instagram,New customers,Leads,28
2026-06-01,Display Ads,14,3190,18,0,Twitter,Broad audience,Awareness,0
2026-06-02,Brand Search,106,2980,179,8,Facebook,Returning visitors,Sales,256
2026-06-02,Summer Sale,77,4512,133,6,Instagram,New customers,Sales,228
2026-06-02,Retargeting,54,1613,100,5,Facebook,Returning visitors,Sales,150
2026-06-02,Product Launch,34,3668,57,3,Pinterest,New customers,Leads,75
2026-06-02,Social Prospecting,32,2870,74,2,Instagram,New customers,Leads,56
2026-06-02,Display Ads,18,3298,20,1,Twitter,Broad audience,Awareness,19
2026-06-03,Brand Search,98,1764,182,8,Facebook,Returning visitors,Sales,256
2026-06-03,Summer Sale,68,2985,105,3,Instagram,New customers,Sales,114
2026-06-03,Retargeting,47,1199,73,6,Facebook,Returning visitors,Sales,180
2026-06-03,Product Launch,38,2662,76,2,Pinterest,New customers,Leads,50
2026-06-03,Social Prospecting,24,3008,53,1,Instagram,New customers,Leads,28
2026-06-03,Display Ads,18,2914,19,0,Twitter,Broad audience,Awareness,0
2026-06-04,Brand Search,111,3514,190,6,Facebook,Returning visitors,Sales,192
2026-06-04,Summer Sale,84,6049,115,4,Instagram,New customers,Sales,152
2026-06-04,Retargeting,66,2141,77,5,Facebook,Returning visitors,Sales,150
2026-06-04,Product Launch,53,4112,58,2,Pinterest,New customers,Leads,50
2026-06-04,Social Prospecting,39,3573,48,2,Instagram,New customers,Leads,56
2026-06-04,Display Ads,24,4696,19,1,Twitter,Broad audience,Awareness,19
2026-06-05,Brand Search,135,3352,208,10,Facebook,Returning visitors,Sales,320
2026-06-05,Summer Sale,93,5747,110,4,Instagram,New customers,Sales,152
2026-06-05,Retargeting,52,3152,108,7,Facebook,Returning visitors,Sales,210
2026-06-05,Product Launch,43,3985,90,2,Pinterest,New customers,Leads,50
2026-06-05,Social Prospecting,32,5202,65,1,Instagram,New customers,Leads,28
2026-06-05,Display Ads,21,5632,26,0,Twitter,Broad audience,Awareness,0
2026-06-06,Brand Search,95,2436,221,8,Facebook,Returning visitors,Sales,256
2026-06-06,Summer Sale,66,4019,138,4,Instagram,New customers,Sales,152
2026-06-06,Retargeting,51,1959,108,6,Facebook,Returning visitors,Sales,180
2026-06-06,Product Launch,40,3362,92,2,Pinterest,New customers,Leads,50
2026-06-06,Social Prospecting,40,4272,86,2,Instagram,New customers,Leads,56
2026-06-06,Display Ads,23,4266,25,1,Twitter,Broad audience,Awareness,19
2026-06-07,Brand Search,84,2204,203,5,Facebook,Returning visitors,Sales,160
2026-06-07,Summer Sale,71,3174,112,4,Instagram,New customers,Sales,152
2026-06-07,Retargeting,64,1852,83,5,Facebook,Returning visitors,Sales,150
2026-06-07,Product Launch,38,2585,84,2,Pinterest,New customers,Leads,50
2026-06-07,Social Prospecting,38,3477,73,1,Instagram,New customers,Leads,28
2026-06-07,Display Ads,24,2840,29,0,Twitter,Broad audience,Awareness,0
2026-06-08,Brand Search,111,4246,178,8,Facebook,Returning visitors,Sales,256
2026-06-08,Summer Sale,91,7138,104,4,Instagram,New customers,Sales,152
2026-06-08,Retargeting,69,2291,111,5,Facebook,Returning visitors,Sales,150
2026-06-08,Product Launch,53,4468,86,4,Pinterest,New customers,Leads,100
2026-06-08,Social Prospecting,34,5472,64,1,Instagram,New customers,Leads,28
2026-06-08,Display Ads,20,5811,25,1,Twitter,Broad audience,Awareness,19
2026-06-09,Brand Search,95,3350,181,9,Facebook,Returning visitors,Sales,288
2026-06-09,Summer Sale,106,7665,95,6,Instagram,New customers,Sales,228
2026-06-09,Retargeting,72,3150,121,7,Facebook,Returning visitors,Sales,210
2026-06-09,Product Launch,43,5629,86,3,Pinterest,New customers,Leads,75
2026-06-09,Social Prospecting,39,6025,56,2,Instagram,New customers,Leads,56
2026-06-09,Display Ads,29,6316,24,0,Twitter,Broad audience,Awareness,0
2026-06-10,Brand Search,116,2543,210,6,Facebook,Returning visitors,Sales,192
2026-06-10,Summer Sale,70,4643,135,4,Instagram,New customers,Sales,152
2026-06-10,Retargeting,61,1671,120,7,Facebook,Returning visitors,Sales,210
2026-06-10,Product Launch,45,3266,81,3,Pinterest,New customers,Leads,75
2026-06-10,Social Prospecting,35,3342,55,2,Instagram,New customers,Leads,56
2026-06-10,Display Ads,21,3663,20,1,Twitter,Broad audience,Awareness,19
2026-06-11,Brand Search,116,3203,290,8,Facebook,Returning visitors,Sales,256
2026-06-11,Summer Sale,95,5070,123,5,Instagram,New customers,Sales,190
2026-06-11,Retargeting,76,2759,123,7,Facebook,Returning visitors,Sales,210
2026-06-11,Product Launch,67,3230,91,3,Pinterest,New customers,Leads,75
2026-06-11,Social Prospecting,52,3416,81,2,Instagram,New customers,Leads,56
2026-06-11,Display Ads,31,3596,26,0,Twitter,Broad audience,Awareness,0
2026-06-12,Brand Search,147,5526,222,13,Facebook,Returning visitors,Sales,416
2026-06-12,Summer Sale,122,7320,145,6,Instagram,New customers,Sales,228
2026-06-12,Retargeting,63,3889,162,7,Facebook,Returning visitors,Sales,210
2026-06-12,Product Launch,55,5166,117,4,Pinterest,New customers,Leads,100
2026-06-12,Social Prospecting,41,5824,113,2,Instagram,New customers,Leads,56
2026-06-12,Display Ads,24,6929,34,1,Twitter,Broad audience,Awareness,19
2026-06-13,Brand Search,128,4639,245,9,Facebook,Returning visitors,Sales,288
2026-06-13,Summer Sale,109,6399,102,5,Instagram,New customers,Sales,190
2026-06-13,Retargeting,69,2644,115,9,Facebook,Returning visitors,Sales,270
2026-06-13,Product Launch,61,4695,98,3,Pinterest,New customers,Leads,75
2026-06-13,Social Prospecting,36,5809,60,2,Instagram,New customers,Leads,56
2026-06-13,Display Ads,28,4714,23,0,Twitter,Broad audience,Awareness,0
2026-06-14,Brand Search,87,2182,150,8,Facebook,Returning visitors,Sales,256
2026-06-14,Summer Sale,81,3627,90,4,Instagram,New customers,Sales,152
2026-06-14,Retargeting,59,1994,115,7,Facebook,Returning visitors,Sales,210
2026-06-14,Product Launch,57,3182,55,3,Pinterest,New customers,Leads,75
2026-06-14,Social Prospecting,46,3406,55,1,Instagram,New customers,Leads,28
2026-06-14,Display Ads,21,3069,23,1,Twitter,Broad audience,Awareness,19
2026-06-15,Brand Search,89,2942,185,11,Facebook,Returning visitors,Sales,352
2026-06-15,Summer Sale,72,5308,109,5,Instagram,New customers,Sales,190
2026-06-15,Retargeting,53,2628,136,6,Facebook,Returning visitors,Sales,180
2026-06-15,Product Launch,51,3049,89,4,Pinterest,New customers,Leads,100
2026-06-15,Social Prospecting,35,4139,73,2,Instagram,New customers,Leads,56
2026-06-15,Display Ads,23,5278,26,0,Twitter,Broad audience,Awareness,0
2026-06-16,Brand Search,113,4577,304,8,Facebook,Returning visitors,Sales,256
2026-06-16,Summer Sale,99,7493,136,6,Instagram,New customers,Sales,228
2026-06-16,Retargeting,90,3851,170,9,Facebook,Returning visitors,Sales,270
2026-06-16,Product Launch,65,6475,86,3,Pinterest,New customers,Leads,75
2026-06-16,Social Prospecting,42,5529,88,2,Instagram,New customers,Leads,56
2026-06-16,Display Ads,24,6440,28,1,Twitter,Broad audience,Awareness,19
2026-06-17,Brand Search,119,3460,221,12,Facebook,Returning visitors,Sales,384
2026-06-17,Summer Sale,114,7201,178,8,Instagram,New customers,Sales,304
2026-06-17,Retargeting,94,3604,163,7,Facebook,Returning visitors,Sales,210
2026-06-17,Product Launch,71,4290,84,4,Pinterest,New customers,Leads,100
2026-06-17,Social Prospecting,48,6167,71,3,Instagram,New customers,Leads,84
2026-06-17,Display Ads,37,5638,30,0,Twitter,Broad audience,Awareness,0
2026-06-18,Brand Search,122,3584,233,8,Facebook,Returning visitors,Sales,256
2026-06-18,Summer Sale,92,5498,117,5,Instagram,New customers,Sales,190
2026-06-18,Retargeting,74,1890,114,6,Facebook,Returning visitors,Sales,180
2026-06-18,Product Launch,70,3286,87,3,Pinterest,New customers,Leads,75
2026-06-18,Social Prospecting,46,3413,66,2,Instagram,New customers,Leads,56
2026-06-18,Display Ads,32,4221,20,1,Twitter,Broad audience,Awareness,19
2026-06-19,Brand Search,108,4004,163,8,Facebook,Returning visitors,Sales,256
2026-06-19,Summer Sale,71,5144,112,4,Instagram,New customers,Sales,152
2026-06-19,Retargeting,70,3094,96,4,Facebook,Returning visitors,Sales,120
2026-06-19,Product Launch,49,4074,69,2,Pinterest,New customers,Leads,50
2026-06-19,Social Prospecting,36,4371,72,1,Instagram,New customers,Leads,28
2026-06-19,Display Ads,24,5251,30,0,Twitter,Broad audience,Awareness,0
2026-06-20,Brand Search,124,5255,283,8,Facebook,Returning visitors,Sales,256
2026-06-20,Summer Sale,89,9317,192,6,Instagram,New customers,Sales,228
2026-06-20,Retargeting,63,2831,118,8,Facebook,Returning visitors,Sales,240
2026-06-20,Product Launch,50,4876,106,4,Pinterest,New customers,Leads,100
2026-06-20,Social Prospecting,51,7170,92,2,Instagram,New customers,Leads,56
2026-06-20,Display Ads,36,6205,27,1,Twitter,Broad audience,Awareness,19
2026-06-21,Brand Search,167,3478,318,13,Facebook,Returning visitors,Sales,416
2026-06-21,Summer Sale,119,6989,209,8,Instagram,New customers,Sales,304
2026-06-21,Retargeting,69,2767,195,10,Facebook,Returning visitors,Sales,300
2026-06-21,Product Launch,77,4767,128,3,Pinterest,New customers,Leads,75
2026-06-21,Social Prospecting,62,6042,85,3,Instagram,New customers,Leads,84
2026-06-21,Display Ads,29,6289,34,1,Twitter,Broad audience,Awareness,19
2026-06-22,Brand Search,121,4317,229,13,Facebook,Returning visitors,Sales,416
2026-06-22,Summer Sale,121,6977,168,5,Instagram,New customers,Sales,190
2026-06-22,Retargeting,88,2925,106,7,Facebook,Returning visitors,Sales,210
2026-06-22,Product Launch,78,3739,97,3,Pinterest,New customers,Leads,75
2026-06-22,Social Prospecting,56,4479,88,2,Instagram,New customers,Leads,56
2026-06-22,Display Ads,29,5812,28,1,Twitter,Broad audience,Awareness,19
2026-06-23,Brand Search,118,3770,191,9,Facebook,Returning visitors,Sales,288
2026-06-23,Summer Sale,90,5873,121,6,Instagram,New customers,Sales,228
2026-06-23,Retargeting,91,2952,121,7,Facebook,Returning visitors,Sales,210
2026-06-23,Product Launch,72,5240,69,3,Pinterest,New customers,Leads,75
2026-06-23,Social Prospecting,44,7023,72,2,Instagram,New customers,Leads,56
2026-06-23,Display Ads,30,7078,27,0,Twitter,Broad audience,Awareness,0
2026-06-24,Brand Search,144,4685,238,9,Facebook,Returning visitors,Sales,288
2026-06-24,Summer Sale,94,7304,176,6,Instagram,New customers,Sales,228
2026-06-24,Retargeting,80,4019,136,8,Facebook,Returning visitors,Sales,240
2026-06-24,Product Launch,74,5984,92,5,Pinterest,New customers,Leads,125
2026-06-24,Social Prospecting,45,7265,93,3,Instagram,New customers,Leads,84
2026-06-24,Display Ads,34,7805,34,1,Twitter,Broad audience,Awareness,19
2026-06-25,Brand Search,205,5150,391,15,Facebook,Returning visitors,Sales,480
2026-06-25,Summer Sale,138,6828,179,8,Instagram,New customers,Sales,304
2026-06-25,Retargeting,75,2533,194,10,Facebook,Returning visitors,Sales,300
2026-06-25,Product Launch,65,4864,126,5,Pinterest,New customers,Leads,125
2026-06-25,Social Prospecting,49,5108,130,2,Instagram,New customers,Leads,56
2026-06-25,Display Ads,44,6567,39,1,Twitter,Broad audience,Awareness,19
2026-06-26,Brand Search,182,4284,296,12,Facebook,Returning visitors,Sales,384
2026-06-26,Summer Sale,97,6183,203,5,Instagram,New customers,Sales,190
2026-06-26,Retargeting,93,3200,175,10,Facebook,Returning visitors,Sales,300
2026-06-26,Product Launch,64,4456,142,3,Pinterest,New customers,Leads,75
2026-06-26,Social Prospecting,65,4427,87,2,Instagram,New customers,Leads,56
2026-06-26,Display Ads,35,5432,42,0,Twitter,Broad audience,Awareness,0
2026-06-27,Brand Search,169,5395,202,9,Facebook,Returning visitors,Sales,288
2026-06-27,Summer Sale,108,9042,140,4,Instagram,New customers,Sales,152
2026-06-27,Retargeting,66,4146,143,8,Facebook,Returning visitors,Sales,240
2026-06-27,Product Launch,74,7088,95,3,Pinterest,New customers,Leads,75
2026-06-27,Social Prospecting,59,6723,72,2,Instagram,New customers,Leads,56
2026-06-27,Display Ads,37,7767,32,1,Twitter,Broad audience,Awareness,19
2026-06-28,Brand Search,142,5529,229,13,Facebook,Returning visitors,Sales,416
2026-06-28,Summer Sale,145,7870,174,7,Instagram,New customers,Sales,266
2026-06-28,Retargeting,99,4374,128,7,Facebook,Returning visitors,Sales,210
2026-06-28,Product Launch,65,7442,134,4,Pinterest,New customers,Leads,100
2026-06-28,Social Prospecting,53,7277,92,3,Instagram,New customers,Leads,84
2026-06-28,Display Ads,34,6320,37,1,Twitter,Broad audience,Awareness,19
2026-06-29,Brand Search,205,4544,325,12,Facebook,Returning visitors,Sales,384
2026-06-29,Summer Sale,136,6405,239,10,Instagram,New customers,Sales,380
2026-06-29,Retargeting,101,2881,231,12,Facebook,Returning visitors,Sales,360
2026-06-29,Product Launch,73,4203,122,5,Pinterest,New customers,Leads,125
2026-06-29,Social Prospecting,74,4446,112,3,Instagram,New customers,Leads,84
2026-06-29,Display Ads,40,6403,38,0,Twitter,Broad audience,Awareness,0
2026-06-30,Brand Search,202,5754,372,14,Facebook,Returning visitors,Sales,448
2026-06-30,Summer Sale,111,9236,223,9,Instagram,New customers,Sales,342
2026-06-30,Retargeting,120,3734,238,11,Facebook,Returning visitors,Sales,330
2026-06-30,Product Launch,82,5443,167,5,Pinterest,New customers,Leads,125
2026-06-30,Social Prospecting,81,7458,114,2,Instagram,New customers,Leads,56
2026-06-30,Display Ads,46,8560,47,1,Twitter,Broad audience,Awareness,19`;
