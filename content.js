/* The guide itself: every age stage and everything it says. Text lives here, behavior in app.js. */
const S=[
{id:"0-3",label:"0-3 months",from:0,to:3,
daily:[
["Tummy time","Awake and watched, on a firm surface. Start with 1 to 3 minutes a few times a day and build to about 15 to 30 minutes in total by 7 weeks."],
["Baby massage","A few calm minutes with a plain plant oil, for example after the bath. Optional, but good for bonding and sleep."],
["Feed on demand","Usually 8 to 12 feeds in 24 hours, breast milk or infant formula only."],
["Vitamin D drops","Every day, usually combined with fluoride in Germany. Your pediatrician prescribes them."],
["Skin-to-skin time","Baby on your bare chest. Calms both of you."],
["Talk, sing, look","Face to face, about 20 to 30 cm away. That is how far a newborn sees clearly."],
["Sleep on the back","In their own crib, in your room, with nothing else in it."]],
avoid:[
["Water, tea or juice","Milk covers all the fluid a baby needs, even in summer. Water can upset their salt balance."],
["Honey, even a taste","Can carry botulism spores. Not before the first birthday."],
["Cereal or food in the bottle","The gut is not ready, and it raises the choking risk."],
["Tummy or side sleeping","Always back to sleep. No pillow, duvet, bumper or soft toys in the crib."],
["Shaking","Never, not even in play. It can cause brain injury."],
["Smoke","No smoking in the home or car, and change clothes after smoking."],
["Overheating","No hat indoors, a sleeping bag instead of a duvet, about 16 to 20 °C in the bedroom."],
["Medicine without asking","No aspirin, and no dose without your pediatrician's go-ahead."]],
miles:[["Calms down when spoken to or picked up"],["Looks at your face"],["Smiles when you talk or smile at them"],["Makes sounds other than crying, such as cooing"],["Holds the head up during tummy time"],["Opens the hands briefly"]],mby:"2 months",
food:[["Breast milk or infant formula only","Nothing else is needed until about 6 months."],["Watch the diapers","About 5 to 6 wet diapers a day after the first week means baby drinks enough."]],
check:"U2 (day 3-10), U3 (week 4-5), U4 (month 3-4)."},

{id:"3-6",label:"3-6 months",from:3,to:6,
daily:[
["Tummy time and floor play","Several times a day on a blanket. Put a toy just out of reach to encourage reaching and rolling."],
["Baby massage","Still welcome, especially as part of the bedtime routine."],
["Read and chat","Name things and answer their babbles, like a conversation."],
["Vitamin D drops","Every day."],
["Feed on demand","Breast milk or formula. Feeds get fewer and bigger."],
["Sleep on the back","If baby rolls over on their own and can roll both ways, you can leave them."]],
avoid:[
["Water and juice","Still not needed before 6 months."],
["Honey","Not before 12 months."],
["Solid food too early","Not before the start of the 5th month, and only once baby shows the signs of readiness."],
["Baby walkers","They cause falls and injuries and do not help walking."],
["Screens","None, except video calls with family."],
["Leaving baby on a high surface","Rolling starts suddenly. Keep one hand on baby on the changing table."],
["Small objects in reach","Everything goes in the mouth now."]],
miles:[["Laughs"],["Rolls from tummy to back"],["Reaches for a toy and grabs it"],["Takes turns making sounds with you"],["Leans on the hands when sitting with support"],["Holds the head steady without support"]],mby:"6 months",
food:[["Milk is still the whole menu","Exclusive breast milk or formula until around 6 months is the WHO advice."],["Signs baby is ready for food","Sits with support and holds the head steady, watches you eat and opens the mouth, no longer pushes the spoon out with the tongue."],["When to start","In Germany, between the start of the 5th and the start of the 7th month, as soon as baby is ready."]],
check:"U4 (month 3-4), U5 (month 6-7)."},

{id:"6-9",label:"6-9 months",from:6,to:9,
daily:[
["Solid food","Start with one meal a day and slowly build up to three."],
["Water from an open cup","A few sips with meals. Breast milk or formula is still the main drink."],
["Floor time","Sitting, crawling, reaching. Lots of space and few rules on a safe floor."],
["Books and peekaboo","Short picture books, naming, peekaboo games."],
["Brush the first teeth","Twice a day with a rice-grain amount of fluoride toothpaste."],
["Vitamin D drops","Every day."]],
avoid:[
["Honey","Not before 12 months."],
["Cow's milk as a drink","Fine in cooking, not as the main drink before 12 months."],
["Salt, sugar and sweet drinks","No added salt or sugar, no juice or squash."],
["Choking foods","Whole nuts, whole grapes, popcorn, raw hard apple or carrot. Cut round food lengthways."],
["Raw egg, meat, fish and raw milk","Cook everything through."],
["Alone in the bath","Not even for a few seconds."],
["Rice drinks and plant milks","Not as a milk replacement."]],
miles:[["Sits without support"],["Babbles chains like \"mamama\" or \"bababa\""],["Looks when you call their name"],["May be shy or clingy with strangers"],["Moves a toy from one hand to the other"],["Lifts the arms to be picked up"]],mby:"9 months",
food:[["Iron first","Pureed vegetables with a little meat, or iron-fortified cereal. Then fruit and cereal-milk meals."],["Allergen foods early","Well-cooked egg and thinned smooth peanut butter can come early and should stay in the diet. Ask your pediatrician first if baby has severe eczema."],["Soft textures","From smooth puree to mashed and soft finger foods."]],
check:"U5 (month 6-7)."},

{id:"9-12",label:"9-12 months",from:9,to:12,
daily:[
["Three meals, one or two snacks","Family food, mashed or cut small, eaten together."],
["Self-feeding","Let baby use fingers and a spoon. Mess is learning."],
["Name everything","Point and name, read every day, sing with gestures."],
["Standing and cruising","Low furniture to pull up on and walk along."],
["Brush teeth twice","Rice-grain amount of fluoride toothpaste."]],
avoid:[
["Honey","Wait until the first birthday."],
["Cow's milk as the main drink","Still breast milk or formula until 12 months."],
["Bottle in bed","Milk around the teeth overnight causes decay."],
["Stairs and windows","Stair gates, window locks, hot drinks out of reach."],
["Button batteries and small parts","A swallowed button battery is an emergency. Call 112."],
["Screens","Still none, except video calls."]],
miles:[["Waves bye-bye"],["Calls a parent \"mama\", \"dada\" or another special name"],["Understands \"no\""],["Pulls up to stand"],["Walks holding on to furniture"],["Picks up small things with thumb and finger"]],mby:"12 months",
food:[["Family meals","Same food as you, without salt and with soft textures."],["Water as the drink","From an open cup with meals and in between."]],
check:"U6 (month 10-12)."},

{id:"12-18",label:"12-18 months",from:12,to:18,
daily:[
["Family meals","Three meals and two snacks at the table together."],
["Water as the main drink","Cow's milk is fine now, up to about 2 cups (about 500 ml) a day so there is room for food."],
["Outdoor play","Walking, climbing, sandpit. At least a few hours of active play spread over the day."],
["Read and talk","Simple instructions, name feelings, let them point to pictures."],
["Brush teeth twice","With fluoride toothpaste."]],
avoid:[
["Whole nuts, popcorn, hard sweets","Choking risk until about 4 to 5 years."],
["Juice and sweet drinks","Water and milk only."],
["Screens","Avoid before 18 months, except video calls."],
["Forward-facing car seat","Keep rear-facing as long as the seat allows."],
["Low-fat milk products","Toddlers need the fat."]],
miles:[["Walks without holding on"],["Tries to say three or more words besides \"mama\" and \"dada\""],["Follows a one-step instruction without gestures, like \"give me the toy\""],["Scribbles"],["Copies you doing chores"],["Points to show you something interesting"]],mby:"18 months",
food:[["Like the family","Soft, small pieces, little salt and sugar."],["Picky eating is normal","Keep offering. It can take 10 to 15 tries before a new food is accepted."]],
check:"Next is the U7 (month 21-24)."},

{id:"18-24",label:"18-24 months",from:18,to:24,
daily:[
["Talk in short sentences","Expand their words: \"car\" becomes \"yes, a red car\"."],
["Read every day","Let them point and name pictures."],
["Run, climb, kick a ball","Active play outdoors every day."],
["Spoon and cup","Let them eat with a spoon and drink from an open cup."],
["Brush teeth twice","With fluoride toothpaste."]],
avoid:[
["Screens alone","If any, short, good quality and watched together."],
["Choking foods","Whole nuts, popcorn, hard sweets, whole grapes."],
["The bottle","Move from bottle to cup."],
["Smacking","It harms and does not teach. Calm limits and routines work better."]],
miles:[["Says at least two words together, like \"more milk\""],["Points to things in a book when you ask"],["Kicks a ball"],["Runs"],["Eats with a spoon"],["Notices when others are hurt or upset"]],mby:"24 months",
food:[["Three meals, two snacks","Same food as the family."]],
check:"U7 (month 21-24)."},

{id:"24-36",label:"2-3 years",from:24,to:36,
daily:[
["Conversations","Ask open questions and wait for the answer."],
["Play with other children","Playground, toddler groups, nursery."],
["Under 1 hour of screens","Less is better, and together when you can."],
["Potty when ready","Most children are ready between 2 and 3 years. Follow their signals."],
["Brush teeth twice","Ask your dentist how much toothpaste to use."]],
avoid:[
["Whole nuts and hard sweets","Choking risk until about 4 to 5 years."],
["Sweet drinks","Water and milk."],
["More than 1 hour of screens a day","It crowds out talking and play."]],
miles:[["Talks with you in a conversation, at least two back-and-forths"],["Says their first name when asked"],["Uses words like \"I\", \"me\" and \"we\""],["Says about 50 words or more"],["Draws a circle when you show them how"],["Jumps off the ground with both feet"]],mby:"3 years",
food:[["Family food","Regular meals and planned snacks, not grazing."]],
check:"U7a (month 34-36)."}];

const EX={
"0-3":{
watch:[
["Head shape","Soft skulls flatten easily. Each night lay baby with the head at the other end of the crib, so they turn the other way to look at the room. Switch the arm you carry and feed in, and give plenty of tummy time. A flat spot, or a head that always turns to one side, is worth showing your pediatrician early: physiotherapy works best before 6 months."],
["Hips","Hips are checked by ultrasound at the U3. Carry and swaddle so the legs can bend up and fall apart, like a frog, never pressed straight together."],
["Yellow skin and stool color","Some yellow skin in the first week is common. If it lasts beyond two weeks, or the poo is pale, grey or white, see the doctor the same day. The U-booklet has a stool color card."],
["Umbilical cord","Keep it clean and dry; it falls off in 1 to 3 weeks. Redness spreading round it, a bad smell or pus: see the doctor."],
["Soft spot (fontanelle)","Sunken can mean too little fluid. Bulging while baby is calm and upright needs a doctor right away."],
["Vomiting","Small spit-ups are normal. Forceful, projectile vomiting after every feed, especially at 2 to 8 weeks, needs a doctor."],
["Nails","They grow fast and scratch. File or trim them while baby sleeps."],
["Crying","Crying peaks at around 6 weeks. If you reach your limit, put baby down safely in the crib and step out for a few minutes."]],
safe:[
["Car seat","Rear-facing infant seat from the first ride home, never in front of an active airbag."],
["Bath water","About 37 °C. Test with your elbow or a thermometer, and run the cold water first."],
["Hot drinks","Never drink hot tea or coffee while holding the baby."],
["Smoke alarms","One in the baby's room and on every floor."]],
you:[
["Baby blues or more","Tearful days in the first two weeks are common. Low mood, anxiety or numbness that lasts longer is treatable: talk to your midwife or doctor. This affects fathers too."],
["Midwife visits","In Germany, midwife (Hebamme) home visits are covered by health insurance for the first 12 weeks, and more on request."],
["Paperwork","Register the birth at the Standesamt within a week. Then the health insurance, Kindergeld and Elterngeld. Elterngeld is paid back only 3 months before the application, so apply early."],
["Sleep and help","Sleep when baby sleeps when you can, and say yes to offers of food and help."]],
ahead:[
["Kita place","If you will need childcare, register now. Waiting lists are long in many towns."],
["Rolling is coming","From about 3 to 4 months, never leave baby on a sofa, bed or changing table."],
["U4 and vaccinations","Book the U4 (month 3 to 4) and the vaccination appointments."]]},
"3-6":{
watch:[
["Head shape","Keep switching sides in the crib and plenty of tummy time. A flat spot that is not improving: ask about physiotherapy now, while the skull is still growing fast."],
["Eyes","Occasional crossed eyes are normal until about 4 months. After that, or if one eye turns all the time, have it checked."],
["Hearing","Baby should turn toward voices and startle at loud noises. If not, mention it."],
["Drooling and chewing","Often starts now; the first teeth may follow from about 6 months."],
["Sun","Keep baby out of direct sun in the first year: shade, a hat and light clothes."]],
safe:[
["Cords and strings","Blind cords, dummy chains and necklaces out of reach and never round the neck."],
["Toys","Bigger than a toilet-roll tube, no small parts or loose batteries."],
["Bouncers and car seats","Only on the floor, never on a table or counter."]],
you:[
["Back to work planning","Decide on parental leave splits and childcare start dates."]],
ahead:[
["High chair and spoons","Food starts around 6 months."],
["Baby-proof before crawling","Socket covers, cupboard locks, cleaning products up high, cables away."],
["Teeth","A soft baby toothbrush and fluoride toothpaste for the first tooth."],
["U5","Book the U5 (month 6 to 7)."]]},
"6-9":{
watch:[
["First teeth","Usually from 6 to 10 months. Gums can be sore; a cool teething ring helps. Teething does not cause high fever."],
["First dentist visit","In Germany, dental checkups are covered from 6 months. Go once the first tooth appears."],
["Constipation with new food","Hard poo is common when food starts. Offer water with meals and vegetables, pear or plum."],
["Stranger anxiety","Normal, and a sign of a strong bond."]],
safe:[
["Baby-proof now","Sockets, stairs, cupboards and cables."],
["Poison numbers","Save your state's Giftnotruf (poison centre) number in your phone."],
["Cleaning products and medicines","Locked or high up, never decanted into drink bottles."],
["Furniture","Anchor shelves and dressers to the wall."],
["Water","Buckets, ponds and paddling pools: baby can drown in a few centimeters of water."],
["Houseplants","Move poisonous plants out of reach."]],
you:[
["Settling-in for Kita","The Eingewöhnung usually takes 2 to 4 weeks. Plan it into your return to work."]],
ahead:[
["Stair gates","Before baby pulls up and starts climbing."],
["Shoes can wait","Barefoot is best indoors; shoes only once baby walks outside."],
["U6","Book the U6 (month 10 to 12)."]]},
"9-12":{
watch:[
["Separation anxiety","Crying when you leave is normal now. Short, confident goodbyes help."],
["Night waking","Common again at this age, often around new skills."],
["Feet","Flat-looking feet are normal; the arch forms later."]],
safe:[
["Kitchen","Pan handles turned inward, use the back hob, no tablecloths baby can pull."],
["Windows and balconies","Window locks, nothing to climb near windows."],
["Magnets","Swallowed magnets are an emergency, just like button batteries."]],
you:[],
ahead:[
["One-year vaccinations","MMR and chickenpox are due around the first birthday."],
["Switch to cups","Plan to drop the bottle by about 18 months."],
["First shoes","Once baby walks outdoors, get feet measured."]]},
"12-18":{
watch:[
["Bow legs","Normal until about 2 years. Ask if it is one-sided or getting worse."],
["Tantrums","Normal from now. Stay calm, name the feeling, keep the limit."],
["Sleep","About 11 to 14 hours in 24, usually moving to one nap."],
["Dentist","Checkups twice a year."]],
safe:[
["Silent drowning","Toddlers drown quietly in shallow water. Stay within arm's reach at baths and pools."],
["Medicines and handbags","Visitors' handbags often hold pills. Keep them up high."],
["Parking spaces","Hold hands; small children are invisible behind cars."]],
you:[],
ahead:[
["U7","Book the U7 (month 21 to 24)."],
["Potty readiness","Signs to look for: dry for 2 hours, interest in the toilet, says when the diaper is full."]]},
"18-24":{
watch:[
["Speech","Fewer than about 50 words at 2 years, or no two-word phrases: ask your pediatrician about a speech and hearing check. Early help works best."],
["Picky eating","Normal. Offer, don't force; keep mealtimes calm."],
["Eyes","Squinting, tilting the head or covering one eye: get vision checked."]],
safe:[
["Climbing","Anchored furniture, window locks, nothing to climb under windows."],
["Bath","Still never alone in the bath."]],
you:[],
ahead:[
["Kindergarten","Many children change from daycare to kindergarten at 3; check registration dates."],
["U7a","Book the U7a (month 34 to 36)."]]},
"24-36":{
watch:[
["Stuttering","Short phases while speech grows fast are common. Lasting over 6 months, or with strain: get a speech check."],
["Night fears","Nightmares and fear of the dark begin. Comfort, routine and a night light help."],
["Vision","Checked at the U7a."]],
safe:[
["Bike and scooter","Helmet every time."],
["Road","Hold hands near traffic; toddlers dart without warning."],
["Car seat","Keep the right group and harness size for weight and height."]],
you:[],
ahead:[
["U8","At about 46 to 48 months."],
["Kindergarten start","Plan the settling-in time."]]}};
const VX={
"0-3":[
["RSV antibody (nirsevimab or clesrovimab)","One injection that protects against RSV through the first winter. Born October to March: as soon as possible after birth. Born April to September: in the autumn before the first RSV season, usually September to November. Strictly an antibody, not a vaccine."],
["Rotavirus, from 6 weeks","Oral drops, no needle. The first dose must be given by 12 weeks at the latest."],
["At 2 months","6-in-1 (diphtheria, tetanus, whooping cough, polio, Hib, hepatitis B), pneumococcal and meningococcal B. Plus the next rotavirus dose."],
["Premature babies","Get an extra 6-in-1 and pneumococcal dose at 3 months."]],
"3-6":[
["At 3 to 4 months","Rotavirus again; depending on the vaccine, 2 or 3 doses in total, all done by 24 or 32 weeks."],
["At 4 months","Second dose of 6-in-1, pneumococcal and meningococcal B."]],
"6-9":[
["No routine shots now","A good time to catch up on anything missed. Babies born April to September get the RSV antibody in the autumn if they haven't had it."]],
"9-12":[
["At 11 months","Third 6-in-1 and pneumococcal dose, which completes the basic series. First measles, mumps, rubella (MMR) and chickenpox dose, usually as two separate injections the first time."],
["Measles and Kita","By law, a child in Kita needs proof of one measles vaccination from age 1 and two from age 2."]],
"12-18":[
["At 12 months","Third meningococcal B dose."],
["At 15 months","Second MMR and chickenpox dose, often as one combined MMRV injection."]],
"18-24":[
["Check the vaccination booklet","All basic vaccinations should be finished by 23 months. Bring the Impfpass to the U7 so missed doses can be caught up."]],
"24-36":[
["No routine shots now","Next boosters (tetanus, diphtheria, whooping cough) are at 5 to 6 years. Children with chronic illnesses may need a yearly flu shot."]]};
S.forEach(s=>{Object.assign(s,EX[s.id]);s.vax=VX[s.id]});
