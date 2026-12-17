// Exercise demos: photos + instructions from free-exercise-db (github.com/yuhonas/free-exercise-db, public domain / Unlicense).
// Two frames per movement loop like a GIF. Keys = routine exercise ids; TEXT_DEMOS match warm-up / finisher / mobility text.
export const DEMOS = {
 "bench": {
  "src": "Barbell_Bench_Press_-_Medium_Grip",
  "title": "Barbell Bench Press - Medium Grip",
  "frames": [
   "art/demo/bench-0.jpg",
   "art/demo/bench-1.jpg"
  ],
  "steps": [
   "Lie back on a flat bench. Using a medium width grip (a grip that creates a 90-degree angle in the middle of the movement between the forearms and the upper arms), lift the bar from the rack and hold it straight over you with your arms locked. This will be your starting position.",
   "From the starting position, breathe in and begin coming down slowly until the bar touches your middle chest.",
   "After a brief pause, push the bar back to the starting position as you breathe out. Focus on pushing the bar using your chest muscles. Lock your arms and squeeze your chest in the contracted position at the top of the motion, hold for a second and then start coming down slowly again. Tip: Ideally, lowering the weight should take about twice as long as raising it.",
   "Repeat the movement for the prescribed amount of repetitions.",
   "When you are done, place the bar back in the rack."
  ],
  "primary": [
   "chest"
  ],
  "secondary": [
   "shoulders",
   "triceps"
  ],
  "equipment": "barbell",
  "note": "Training alone? Do it with dumbbells, or set the rack safeties just below chest height."
 },
 "incdb": {
  "src": "Incline_Dumbbell_Press",
  "title": "Incline Dumbbell Press",
  "frames": [
   "art/demo/incdb-0.jpg",
   "art/demo/incdb-1.jpg"
  ],
  "steps": [
   "Lie back on an incline bench with a dumbbell in each hand atop your thighs. The palms of your hands will be facing each other.",
   "Then, using your thighs to help push the dumbbells up, lift the dumbbells one at a time so that you can hold them at shoulder width.",
   "Once you have the dumbbells raised to shoulder width, rotate your wrists forward so that the palms of your hands are facing away from you. This will be your starting position.",
   "Be sure to keep full control of the dumbbells at all times. Then breathe out and push the dumbbells up with your chest.",
   "Lock your arms at the top, hold for a second, and then start slowly lowering the weight. Tip Ideally, lowering the weights should take about twice as long as raising them.",
   "Repeat the movement for the prescribed amount of repetitions.",
   "When you are done, place the dumbbells back on your thighs and then on the floor. This is the safest manner to release the dumbbells."
  ],
  "primary": [
   "chest"
  ],
  "secondary": [
   "shoulders",
   "triceps"
  ],
  "equipment": "dumbbell"
 },
 "fly": {
  "src": "Dumbbell_Flyes",
  "title": "Dumbbell Flyes",
  "frames": [
   "art/demo/fly-0.jpg",
   "art/demo/fly-1.jpg"
  ],
  "steps": [
   "Lie down on a flat bench with a dumbbell on each hand resting on top of your thighs. The palms of your hand will be facing each other.",
   "Then using your thighs to help raise the dumbbells, lift the dumbbells one at a time so you can hold them in front of you at shoulder width with the palms of your hands facing each other. Raise the dumbbells up like you're pressing them, but stop and hold just before you lock out. This will be your starting position.",
   "With a slight bend on your elbows in order to prevent stress at the biceps tendon, lower your arms out at both sides in a wide arc until you feel a stretch on your chest. Breathe in as you perform this portion of the movement. Tip: Keep in mind that throughout the movement, the arms should remain stationary; the movement should only occur at the shoulder joint.",
   "Return your arms back to the starting position as you squeeze your chest muscles and breathe out. Tip: Make sure to use the same arc of motion used to lower the weights.",
   "Hold for a second at the contracted position and repeat the movement for the prescribed amount of repetitions."
  ],
  "primary": [
   "chest"
  ],
  "secondary": [],
  "equipment": "dumbbell"
 },
 "cgbench": {
  "src": "Close-Grip_Barbell_Bench_Press",
  "title": "Close-Grip Barbell Bench Press",
  "frames": [
   "art/demo/cgbench-0.jpg",
   "art/demo/cgbench-1.jpg"
  ],
  "steps": [
   "Lie back on a flat bench. Using a close grip (around shoulder width), lift the bar from the rack and hold it straight over you with your arms locked. This will be your starting position.",
   "As you breathe in, come down slowly until you feel the bar on your middle chest. Tip: Make sure that - as opposed to a regular bench press - you keep the elbows close to the torso at all times in order to maximize triceps involvement.",
   "After a second pause, bring the bar back to the starting position as you breathe out and push the bar using your triceps muscles. Lock your arms in the contracted position, hold for a second and then start coming down slowly again. Tip: It should take at least twice as long to go down than to come up.",
   "Repeat the movement for the prescribed amount of repetitions.",
   "When you are done, place the bar back in the rack."
  ],
  "primary": [
   "triceps"
  ],
  "secondary": [
   "chest",
   "shoulders"
  ],
  "equipment": "barbell"
 },
 "ohext": {
  "src": "Standing_Dumbbell_Triceps_Extension",
  "title": "Standing Dumbbell Triceps Extension",
  "frames": [
   "art/demo/ohext-0.jpg",
   "art/demo/ohext-1.jpg"
  ],
  "steps": [
   "To begin, stand up with a dumbbell held by both hands. Your feet should be about shoulder width apart from each other. Slowly use both hands to grab the dumbbell and lift it over your head until both arms are fully extended.",
   "The resistance should be resting in the palms of your hands with your thumbs around it. The palm of the hands should be facing up towards the ceiling. This will be your starting position.",
   "Keeping your upper arms close to your head with elbows in and perpendicular to the floor, lower the resistance in a semicircular motion behind your head until your forearms touch your biceps. Tip: The upper arms should remain stationary and only the forearms should move. Breathe in as you perform this step.",
   "Go back to the starting position by using the triceps to raise the dumbbell. Breathe out as you perform this step.",
   "Repeat for the recommended amount of repetitions."
  ],
  "primary": [
   "triceps"
  ],
  "secondary": [],
  "equipment": "dumbbell"
 },
 "row": {
  "src": "Bent_Over_Barbell_Row",
  "title": "Bent Over Barbell Row",
  "frames": [
   "art/demo/row-0.jpg",
   "art/demo/row-1.jpg"
  ],
  "steps": [
   "Holding a barbell with a pronated grip (palms facing down), bend your knees slightly and bring your torso forward, by bending at the waist, while keeping the back straight until it is almost parallel to the floor. Tip: Make sure that you keep the head up. The barbell should hang directly in front of you as your arms hang perpendicular to the floor and your torso. This is your starting position.",
   "Now, while keeping the torso stationary, breathe out and lift the barbell to you. Keep the elbows close to the body and only use the forearms to hold the weight. At the top contracted position, squeeze the back muscles and hold for a brief pause.",
   "Then inhale and slowly lower the barbell back to the starting position.",
   "Repeat for the recommended amount of repetitions."
  ],
  "primary": [
   "middle back"
  ],
  "secondary": [
   "biceps",
   "lats",
   "shoulders"
  ],
  "equipment": "barbell"
 },
 "dbrow": {
  "src": "One-Arm_Dumbbell_Row",
  "title": "One-Arm Dumbbell Row",
  "frames": [
   "art/demo/dbrow-0.jpg",
   "art/demo/dbrow-1.jpg"
  ],
  "steps": [
   "Choose a flat bench and place a dumbbell on each side of it.",
   "Place the right leg on top of the end of the bench, bend your torso forward from the waist until your upper body is parallel to the floor, and place your right hand on the other end of the bench for support.",
   "Use the left hand to pick up the dumbbell on the floor and hold the weight while keeping your lower back straight. The palm of the hand should be facing your torso. This will be your starting position.",
   "Pull the resistance straight up to the side of your chest, keeping your upper arm close to your side and keeping the torso stationary. Breathe out as you perform this step. Tip: Concentrate on squeezing the back muscles once you reach the full contracted position. Also, make sure that the force is performed with the back muscles and not the arms. Finally, the upper torso should remain stationary and only the arms should move. The forearms should do no other work except for holding the dumbbell; therefore do not try to pull the dumbbell up using the forearms.",
   "Lower the resistance straight down to the starting position. Breathe in as you perform this step.",
   "Repeat the movement for the specified amount of repetitions.",
   "Switch sides and repeat again with the other arm."
  ],
  "primary": [
   "middle back"
  ],
  "secondary": [
   "biceps",
   "lats",
   "shoulders"
  ],
  "equipment": "dumbbell"
 },
 "pullover": {
  "src": "Bent-Arm_Dumbbell_Pullover",
  "title": "Bent-Arm Dumbbell Pullover",
  "frames": [
   "art/demo/pullover-0.jpg",
   "art/demo/pullover-1.jpg"
  ],
  "steps": [
   "Place a dumbbell standing up on a flat bench.",
   "Ensuring that the dumbbell stays securely placed at the top of the bench, lie perpendicular to the bench (torso across it as in forming a cross) with only your shoulders lying on the surface. Hips should be below the bench and legs bent with feet firmly on the floor. The head will be off the bench as well.",
   "Grasp the dumbbell with both hands and hold it straight over your chest with a bend in your arms. Both palms should be pressing against the underside one of the sides of the dumbbell. This will be your starting position. Caution: Always ensure that the dumbbell used for this exercise is secure. Using a dumbbell with loose plates can result in the dumbbell falling apart and falling on your face.",
   "While keeping your arms locked in the bent arm position, lower the weight slowly in an arc behind your head while breathing in until you feel a stretch on the chest.",
   "At that point, bring the dumbbell back to the starting position using the arc through which the weight was lowered and exhale as you perform this movement.",
   "Hold the weight on the initial position for a second and repeat the motion for the prescribed number of repetitions."
  ],
  "primary": [
   "chest"
  ],
  "secondary": [
   "lats",
   "shoulders",
   "triceps"
  ],
  "equipment": "dumbbell",
  "note": "Keep a soft bend in the elbows and lower until you feel the stretch."
 },
 "bbcurl": {
  "src": "Barbell_Curl",
  "title": "Barbell Curl",
  "frames": [
   "art/demo/bbcurl-0.jpg",
   "art/demo/bbcurl-1.jpg"
  ],
  "steps": [
   "Stand up with your torso upright while holding a barbell at a shoulder-width grip. The palm of your hands should be facing forward and the elbows should be close to the torso. This will be your starting position.",
   "While holding the upper arms stationary, curl the weights forward while contracting the biceps as you breathe out. Tip: Only the forearms should move.",
   "Continue the movement until your biceps are fully contracted and the bar is at shoulder level. Hold the contracted position for a second and squeeze the biceps hard.",
   "Slowly begin to bring the bar back to starting position as your breathe in.",
   "Repeat for the recommended amount of repetitions."
  ],
  "primary": [
   "biceps"
  ],
  "secondary": [
   "forearms"
  ],
  "equipment": "barbell"
 },
 "hammer": {
  "src": "Hammer_Curls",
  "title": "Hammer Curls",
  "frames": [
   "art/demo/hammer-0.jpg",
   "art/demo/hammer-1.jpg"
  ],
  "steps": [
   "Stand up with your torso upright and a dumbbell on each hand being held at arms length. The elbows should be close to the torso.",
   "The palms of the hands should be facing your torso. This will be your starting position.",
   "Now, while holding your upper arm stationary, exhale and curl the weight forward while contracting the biceps. Continue to raise the weight until the biceps are fully contracted and the dumbbell is at shoulder level. Hold the contracted position for a brief moment as you squeeze the biceps. Tip: Focus on keeping the elbow stationary and only moving your forearm.",
   "After the brief pause, inhale and slowly begin the lower the dumbbells back down to the starting position.",
   "Repeat for the recommended amount of repetitions."
  ],
  "primary": [
   "biceps"
  ],
  "secondary": [],
  "equipment": "dumbbell"
 },
 "farmer": {
  "src": "Farmers_Walk",
  "title": "Farmer's Walk",
  "frames": [
   "art/demo/farmer-0.jpg",
   "art/demo/farmer-1.jpg"
  ],
  "steps": [
   "There are various implements that can be used for the farmers walk. These can also be performed with heavy dumbbells or short bars if these implements aren't available. Begin by standing between the implements.",
   "After gripping the handles, lift them up by driving through your heels, keeping your back straight and your head up.",
   "Walk taking short, quick steps, and don't forget to breathe. Move for a given distance, typically 50-100 feet, as fast as possible."
  ],
  "primary": [
   "forearms"
  ],
  "secondary": [
   "abdominals",
   "glutes",
   "hamstrings",
   "lower back",
   "quadriceps",
   "traps"
  ],
  "equipment": "other"
 },
 "squat": {
  "src": "Barbell_Full_Squat",
  "title": "Barbell Full Squat",
  "frames": [
   "art/demo/squat-0.jpg",
   "art/demo/squat-1.jpg"
  ],
  "steps": [
   "This exercise is best performed inside a squat rack for safety purposes. To begin, first set the bar on a rack just above shoulder level. Once the correct height is chosen and the bar is loaded, step under the bar and place the back of your shoulders (slightly below the neck) across it.",
   "Hold on to the bar using both arms at each side and lift it off the rack by first pushing with your legs and at the same time straightening your torso.",
   "Step away from the rack and position your legs using a shoulder-width medium stance with the toes slightly pointed out. Keep your head up at all times and maintain a straight back. This will be your starting position.",
   "Begin to slowly lower the bar by bending the knees and sitting back with your hips as you maintain a straight posture with the head up. Continue down until your hamstrings are on your calves. Inhale as you perform this portion of the movement.",
   "Begin to raise the bar as you exhale by pushing the floor with the heel or middle of your foot as you straighten the legs and extend the hips to go back to the starting position.",
   "Repeat for the recommended amount of repetitions."
  ],
  "primary": [
   "quadriceps"
  ],
  "secondary": [
   "calves",
   "glutes",
   "hamstrings",
   "lower back"
  ],
  "equipment": "barbell"
 },
 "bss": {
  "src": "Split_Squat_with_Dumbbells",
  "title": "Split Squat with Dumbbells",
  "frames": [
   "art/demo/bss-0.jpg",
   "art/demo/bss-1.jpg"
  ],
  "steps": [
   "Position yourself into a staggered stance with the rear foot elevated and front foot forward.",
   "Hold a dumbbell in each hand, letting them hang at the sides. This will be your starting position.",
   "Begin by descending, flexing your knee and hip to lower your body down. Maintain good posture throughout the movement. Keep the front knee in line with the foot as you perform the exercise.",
   "At the bottom of the movement, drive through the heel to extend the knee and hip to return to the starting position."
  ],
  "primary": [
   "quadriceps"
  ],
  "secondary": [
   "glutes",
   "hamstrings"
  ],
  "equipment": "dumbbell",
  "note": "Rear foot rests on a bench behind you (Bulgarian split squat)."
 },
 "stepup": {
  "src": "Dumbbell_Step_Ups",
  "title": "Dumbbell Step Ups",
  "frames": [
   "art/demo/stepup-0.jpg",
   "art/demo/stepup-1.jpg"
  ],
  "steps": [
   "Stand up straight while holding a dumbbell on each hand (palms facing the side of your legs).",
   "Place the right foot on the elevated platform. Step on the platform by extending the hip and the knee of your right leg. Use the heel mainly to lift the rest of your body up and place the foot of the left leg on the platform as well. Breathe out as you execute the force required to come up.",
   "Step down with the left leg by flexing the hip and knee of the right leg as you inhale. Return to the original standing position by placing the right foot of to next to the left foot on the initial position.",
   "Repeat with the right leg for the recommended amount of repetitions and then perform with the left leg."
  ],
  "primary": [
   "quadriceps"
  ],
  "secondary": [
   "calves",
   "glutes",
   "hamstrings"
  ],
  "equipment": "dumbbell"
 },
 "goblet": {
  "src": "Goblet_Squat",
  "title": "Goblet Squat",
  "frames": [
   "art/demo/goblet-0.jpg",
   "art/demo/goblet-1.jpg"
  ],
  "steps": [
   "Stand holding a light kettlebell by the horns close to your chest. This will be your starting position.",
   "Squat down between your legs until your hamstrings are on your calves. Keep your chest and head up and your back straight.",
   "At the bottom position, pause and use your elbows to push your knees out. Return to the starting position, and repeat for 10-20 repetitions."
  ],
  "primary": [
   "quadriceps"
  ],
  "secondary": [
   "calves",
   "glutes",
   "hamstrings",
   "shoulders"
  ],
  "equipment": "kettlebells",
  "note": "Your version: heels raised on a plate or wedge, dumbbell held at the chest. Shown with a kettlebell."
 },
 "calf": {
  "src": "Standing_Dumbbell_Calf_Raise",
  "title": "Standing Dumbbell Calf Raise",
  "frames": [
   "art/demo/calf-0.jpg",
   "art/demo/calf-1.jpg"
  ],
  "steps": [
   "Stand with your torso upright holding two dumbbells in your hands by your sides. Place the ball of the foot on a sturdy and stable wooden board (that is around 2-3 inches tall) while your heels extend off and touch the floor. This will be your starting position.",
   "With the toes pointing either straight (to hit all parts equally), inwards (for emphasis on the outer head) or outwards (for emphasis on the inner head), raise the heels off the floor as you exhale by contracting the calves. Hold the top contraction for a second.",
   "As you inhale, go back to the starting position by slowly lowering the heels.",
   "Repeat for the recommended amount of times."
  ],
  "primary": [
   "calves"
  ],
  "secondary": [],
  "equipment": "dumbbell",
  "note": "Stand with the balls of your feet on a plate or step for a bigger stretch."
 },
 "ohp": {
  "src": "Standing_Military_Press",
  "title": "Standing Military Press",
  "frames": [
   "art/demo/ohp-0.jpg",
   "art/demo/ohp-1.jpg"
  ],
  "steps": [
   "Start by placing a barbell that is about chest high on a squat rack. Once you have selected the weights, grab the barbell using a pronated (palms facing forward) grip. Make sure to grip the bar wider than shoulder width apart from each other.",
   "Slightly bend the knees and place the barbell on your collar bone. Lift the barbell up keeping it lying on your chest. Take a step back and position your feet shoulder width apart from each other.",
   "Once you pick up the barbell with the correct grip length, lift the bar up over your head by locking your arms. Hold at about shoulder level and slightly in front of your head. This is your starting position.",
   "Lower the bar down to the collarbone slowly as you inhale.",
   "Lift the bar back up to the starting position as you exhale.",
   "Repeat for the recommended amount of repetitions."
  ],
  "primary": [
   "shoulders"
  ],
  "secondary": [
   "triceps"
  ],
  "equipment": "barbell"
 },
 "dbsp": {
  "src": "Seated_Dumbbell_Press",
  "title": "Seated Dumbbell Press",
  "frames": [
   "art/demo/dbsp-0.jpg",
   "art/demo/dbsp-1.jpg"
  ],
  "steps": [
   "Grab a couple of dumbbells and sit on a military press bench or a utility bench that has a back support on it as you place the dumbbells upright on top of your thighs.",
   "Clean the dumbbells up one at a time by using your thighs to bring the dumbbells up to shoulder height at each side.",
   "Rotate the wrists so that the palms of your hands are facing forward. This is your starting position.",
   "As you exhale, push the dumbbells up until they touch at the top.",
   "After a second pause, slowly come down back to the starting position as you inhale.",
   "Repeat for the recommended amount of repetitions."
  ],
  "primary": [
   "shoulders"
  ],
  "secondary": [
   "triceps"
  ],
  "equipment": "dumbbell"
 },
 "lat": {
  "src": "Side_Lateral_Raise",
  "title": "Side Lateral Raise",
  "frames": [
   "art/demo/lat-0.jpg",
   "art/demo/lat-1.jpg"
  ],
  "steps": [
   "Pick a couple of dumbbells and stand with a straight torso and the dumbbells by your side at arms length with the palms of the hand facing you. This will be your starting position.",
   "While maintaining the torso in a stationary position (no swinging), lift the dumbbells to your side with a slight bend on the elbow and the hands slightly tilted forward as if pouring water in a glass. Continue to go up until you arms are parallel to the floor. Exhale as you execute this movement and pause for a second at the top.",
   "Lower the dumbbells back down slowly to the starting position as you inhale.",
   "Repeat for the recommended amount of repetitions."
  ],
  "primary": [
   "shoulders"
  ],
  "secondary": [],
  "equipment": "dumbbell"
 },
 "rdf": {
  "src": "Seated_Bent-Over_Rear_Delt_Raise",
  "title": "Seated Bent-Over Rear Delt Raise",
  "frames": [
   "art/demo/rdf-0.jpg",
   "art/demo/rdf-1.jpg"
  ],
  "steps": [
   "Place a couple of dumbbells looking forward in front of a flat bench.",
   "Sit on the end of the bench with your legs together and the dumbbells behind your calves.",
   "Bend at the waist while keeping the back straight in order to pick up the dumbbells. The palms of your hands should be facing each other as you pick them. This will be your starting position.",
   "Keeping your torso forward and stationary, and the arms slightly bent at the elbows, lift the dumbbells straight to the side until both arms are parallel to the floor. Exhale as you lift the weights. (Note: avoid swinging the torso or bringing the arms back as opposed to the side.)",
   "After a one second contraction at the top, slowly lower the dumbbells back to the starting position.",
   "Repeat for the recommended amount of repetitions."
  ],
  "primary": [
   "shoulders"
  ],
  "secondary": [],
  "equipment": "dumbbell"
 },
 "shrug": {
  "src": "Dumbbell_Shrug",
  "title": "Dumbbell Shrug",
  "frames": [
   "art/demo/shrug-0.jpg",
   "art/demo/shrug-1.jpg"
  ],
  "steps": [
   "Stand erect with a dumbbell on each hand (palms facing your torso), arms extended on the sides.",
   "Lift the dumbbells by elevating the shoulders as high as possible while you exhale. Hold the contraction at the top for a second. Tip: The arms should remain extended at all times. Refrain from using the biceps to help lift the dumbbells. Only the shoulders should be moving up and down.",
   "Lower the dumbbells back to the original position.",
   "Repeat for the recommended amount of repetitions."
  ],
  "primary": [
   "traps"
  ],
  "secondary": [],
  "equipment": "dumbbell"
 },
 "legraise": {
  "src": "Flat_Bench_Lying_Leg_Raise",
  "title": "Flat Bench Lying Leg Raise",
  "frames": [
   "art/demo/legraise-0.jpg",
   "art/demo/legraise-1.jpg"
  ],
  "steps": [
   "Lie with your back flat on a bench and your legs extended in front of you off the end.",
   "Place your hands either under your glutes with your palms down or by the sides holding on to the bench. This will be your starting position.",
   "As you keep your legs extended, straight as possible with your knees slightly bent but locked raise your legs until they make a 90-degree angle with the floor. Exhale as you perform this portion of the movement and hold the contraction at the top for a second.",
   "Now, as you inhale, slowly lower your legs back down to the starting position."
  ],
  "primary": [
   "abdominals"
  ],
  "secondary": [],
  "equipment": "body only"
 },
 "plank": {
  "src": "Plank",
  "title": "Plank",
  "frames": [
   "art/demo/plank-0.jpg",
   "art/demo/plank-1.jpg"
  ],
  "steps": [
   "Get into a prone position on the floor, supporting your weight on your toes and your forearms. Your arms are bent and directly below the shoulder.",
   "Keep your body straight at all times, and hold this position as long as possible. To increase difficulty, an arm or leg can be raised."
  ],
  "primary": [
   "abdominals"
  ],
  "secondary": [],
  "equipment": "body only"
 },
 "dl": {
  "src": "Barbell_Deadlift",
  "title": "Barbell Deadlift",
  "frames": [
   "art/demo/dl-0.jpg",
   "art/demo/dl-1.jpg"
  ],
  "steps": [
   "Stand in front of a loaded barbell.",
   "While keeping the back as straight as possible, bend your knees, bend forward and grasp the bar using a medium (shoulder width) overhand grip. This will be the starting position of the exercise. Tip: If it is difficult to hold on to the bar with this grip, alternate your grip or use wrist straps.",
   "While holding the bar, start the lift by pushing with your legs while simultaneously getting your torso to the upright position as you breathe out. In the upright position, stick your chest out and contract the back by bringing the shoulder blades back. Think of how the soldiers in the military look when they are in standing in attention.",
   "Go back to the starting position by bending at the knees while simultaneously leaning the torso forward at the waist while keeping the back straight. When the weights on the bar touch the floor you are back at the starting position and ready to perform another repetition.",
   "Perform the amount of repetitions prescribed in the program."
  ],
  "primary": [
   "lower back"
  ],
  "secondary": [
   "calves",
   "forearms",
   "glutes",
   "hamstrings",
   "lats",
   "middle back",
   "quadriceps",
   "traps"
  ],
  "equipment": "barbell"
 },
 "rdl": {
  "src": "Romanian_Deadlift",
  "title": "Romanian Deadlift",
  "frames": [
   "art/demo/rdl-0.jpg",
   "art/demo/rdl-1.jpg"
  ],
  "steps": [
   "Put a barbell in front of you on the ground and grab it using a pronated (palms facing down) grip that a little wider than shoulder width. Tip: Depending on the weight used, you may need wrist wraps to perform the exercise and also a raised platform in order to allow for better range of motion.",
   "Bend the knees slightly and keep the shins vertical, hips back and back straight. This will be your starting position.",
   "Keeping your back and arms completely straight at all times, use your hips to lift the bar as you exhale. Tip: The movement should not be fast but steady and under control.",
   "Once you are standing completely straight up, lower the bar by pushing the hips back, only slightly bending the knees, unlike when squatting. Tip: Take a deep breath at the start of the movement and keep your chest up. Hold your breath as you lower and exhale as you complete the movement.",
   "Repeat for the recommended amount of repetitions."
  ],
  "primary": [
   "hamstrings"
  ],
  "secondary": [
   "calves",
   "glutes",
   "lower back"
  ],
  "equipment": "barbell"
 },
 "thrust": {
  "src": "Barbell_Hip_Thrust",
  "title": "Barbell Hip Thrust",
  "frames": [
   "art/demo/thrust-0.jpg",
   "art/demo/thrust-1.jpg"
  ],
  "steps": [
   "Begin seated on the ground with a bench directly behind you. Have a loaded barbell over your legs. Using a fat bar or having a pad on the bar can greatly reduce the discomfort caused by this exercise.",
   "Roll the bar so that it is directly above your hips, and lean back against the bench so that your shoulder blades are near the top of it.",
   "Begin the movement by driving through your feet, extending your hips vertically through the bar. Your weight should be supported by your shoulder blades and your feet. Extend as far as possible, then reverse the motion to return to the starting position."
  ],
  "primary": [
   "glutes"
  ],
  "secondary": [
   "calves",
   "hamstrings"
  ],
  "equipment": "barbell"
 },
 "slrdl": {
  "src": "Kettlebell_One-Legged_Deadlift",
  "title": "Kettlebell One-Legged Deadlift",
  "frames": [
   "art/demo/slrdl-0.jpg",
   "art/demo/slrdl-1.jpg"
  ],
  "steps": [
   "Hold a kettlebell by the handle in one hand. Stand on one leg, on the same side that you hold the kettlebell.",
   "Keeping that knee slightly bent, perform a stiff legged deadlift by bending at the hip, extending your free leg behind you for balance.",
   "Continue lowering the kettlebell until you are parallel to the ground, and then return to the upright position."
  ],
  "primary": [
   "hamstrings"
  ],
  "secondary": [
   "glutes",
   "lower back"
  ],
  "equipment": "kettlebells",
  "note": "Shown with a kettlebell; identical with a dumbbell."
 },
 "deadbug": {
  "src": "Dead_Bug",
  "title": "Dead Bug",
  "frames": [
   "art/demo/deadbug-0.jpg",
   "art/demo/deadbug-1.jpg"
  ],
  "steps": [
   "Begin lying on your back with your hands extended above you toward the ceiling.",
   "Bring your feet, knees, and hips up to 90 degrees.",
   "Exhale hard to bring your ribcage down and flatten your back onto the floor, rotating your pelvis up and squeezing your glutes. Hold this position throughout the movement. This will be your starting position.",
   "Initiate the exercise by extending one leg, straightening the knee and hip to bring the leg just above the ground.",
   "Maintain the position of your lumbar and pelvis as you perform the movement, as your back is going to want to arch.",
   "Stay tight and return the working leg to the starting position.",
   "Repeat on the opposite side, alternating until the set is complete."
  ],
  "primary": [
   "abdominals"
  ],
  "secondary": [],
  "equipment": "body only"
 },
 "sideplank": {
  "src": "Side_Bridge",
  "title": "Side Bridge",
  "frames": [
   "art/demo/sideplank-0.jpg",
   "art/demo/sideplank-1.jpg"
  ],
  "steps": [],
  "primary": [
   "abdominals"
  ],
  "secondary": [
   "shoulders"
  ],
  "equipment": "body only"
 },
 "rope": {
  "src": "Rope_Jumping",
  "title": "Rope Jumping",
  "frames": [
   "art/demo/rope-0.jpg",
   "art/demo/rope-1.jpg"
  ],
  "steps": [
   "Hold an end of the rope in each hand. Position the rope behind you on the ground. Raise your arms up and turn the rope over your head bringing it down in front of you. When it reaches the ground, jump over it. Find a good turning pace that can be maintained. Different speeds and techniques can be used to introduce variation.",
   "Rope jumping is exciting, challenges your coordination, and requires a lot of energy. A 150 lb person will burn about 350 calories jumping rope for 30 minutes, compared to over 450 calories running."
  ],
  "primary": [
   "quadriceps"
  ],
  "secondary": [
   "calves",
   "hamstrings"
  ],
  "equipment": "other"
 },
 "armcircle": {
  "src": "Arm_Circles",
  "title": "Arm Circles",
  "frames": [
   "art/demo/armcircle-0.jpg",
   "art/demo/armcircle-1.jpg"
  ],
  "steps": [
   "Stand up and extend your arms straight out by the sides. The arms should be parallel to the floor and perpendicular (90-degree angle) to your torso. This will be your starting position.",
   "Slowly start to make circles of about 1 foot in diameter with each outstretched arm. Breathe normally as you perform the movement.",
   "Continue the circular motion of the outstretched arms for about ten seconds. Then reverse the movement, going the opposite direction."
  ],
  "primary": [
   "shoulders"
  ],
  "secondary": [
   "traps"
  ],
  "equipment": null
 },
 "pushup": {
  "src": "Pushups",
  "title": "Pushups",
  "frames": [
   "art/demo/pushup-0.jpg",
   "art/demo/pushup-1.jpg"
  ],
  "steps": [
   "Lie on the floor face down and place your hands about 36 inches apart while holding your torso up at arms length.",
   "Next, lower yourself downward until your chest almost touches the floor as you inhale.",
   "Now breathe out and press your upper body back up to the starting position while squeezing your chest.",
   "After a brief pause at the top contracted position, you can begin to lower yourself downward again for as many repetitions as needed."
  ],
  "primary": [
   "chest"
  ],
  "secondary": [
   "shoulders",
   "triceps"
  ],
  "equipment": "body only"
 },
 "catcow": {
  "src": "Cat_Stretch",
  "title": "Cat Stretch",
  "frames": [
   "art/demo/catcow-0.jpg",
   "art/demo/catcow-1.jpg"
  ],
  "steps": [
   "Position yourself on the floor on your hands and knees.",
   "Pull your belly in and round your spine, lower back, shoulders, and neck, letting your head drop.",
   "Hold for 15 seconds."
  ],
  "primary": [
   "lower back"
  ],
  "secondary": [
   "middle back",
   "traps"
  ],
  "equipment": null,
  "note": "Alternate: round the back up (cat), then let it sag and lift the chest (cow)."
 },
 "bwsquat": {
  "src": "Bodyweight_Squat",
  "title": "Bodyweight Squat",
  "frames": [
   "art/demo/bwsquat-0.jpg",
   "art/demo/bwsquat-1.jpg"
  ],
  "steps": [
   "Stand with your feet shoulder width apart. You can place your hands behind your head. This will be your starting position.",
   "Begin the movement by flexing your knees and hips, sitting back with your hips.",
   "Continue down to full depth if you are able,and quickly reverse the motion until you return to the starting position. As you squat, keep your head and chest up and push your knees out."
  ],
  "primary": [
   "quadriceps"
  ],
  "secondary": [
   "glutes",
   "hamstrings"
  ],
  "equipment": "body only"
 },
 "lunge": {
  "src": "Bodyweight_Walking_Lunge",
  "title": "Bodyweight Walking Lunge",
  "frames": [
   "art/demo/lunge-0.jpg",
   "art/demo/lunge-1.jpg"
  ],
  "steps": [
   "Begin standing with your feet shoulder width apart and your hands on your hips.",
   "Step forward with one leg, flexing the knees to drop your hips. Descend until your rear knee nearly touches the ground. Your posture should remain upright, and your front knee should stay above the front foot.",
   "Drive through the heel of your lead foot and extend both knees to raise yourself back up.",
   "Step forward with your rear foot, repeating the lunge on the opposite leg."
  ],
  "primary": [
   "quadriceps"
  ],
  "secondary": [
   "calves",
   "glutes",
   "hamstrings"
  ],
  "equipment": null
 },
 "bridge": {
  "src": "Butt_Lift_Bridge",
  "title": "Butt Lift (Bridge)",
  "frames": [
   "art/demo/bridge-0.jpg",
   "art/demo/bridge-1.jpg"
  ],
  "steps": [
   "Lie flat on the floor on your back with the hands by your side and your knees bent. Your feet should be placed around shoulder width. This will be your starting position.",
   "Pushing mainly with your heels, lift your hips off the floor while keeping your back straight. Breathe out as you perform this part of the motion and hold at the top for a second.",
   "Slowly go back to the starting position as you breathe in."
  ],
  "primary": [
   "glutes"
  ],
  "secondary": [
   "hamstrings"
  ],
  "equipment": "body only",
  "note": "Squeeze the glutes hard at the top; no weight needed for the warm-up."
 },
 "hipflexor": {
  "src": "Kneeling_Hip_Flexor",
  "title": "Kneeling Hip Flexor",
  "frames": [
   "art/demo/hipflexor-0.jpg",
   "art/demo/hipflexor-1.jpg"
  ],
  "steps": [
   "Kneel on a mat and bring your right knee up so the bottom of your foot is on the floor and extend your left leg out behind you so the top of your foot is on the floor.",
   "Shift your weight forward until you feel a stretch in your hip. Hold for 15 seconds, then repeat for your other side."
  ],
  "primary": [
   "quadriceps"
  ],
  "secondary": [
   "quadriceps"
  ],
  "equipment": null
 },
 "child": {
  "src": "Childs_Pose",
  "title": "Child's Pose",
  "frames": [
   "art/demo/child-0.jpg",
   "art/demo/child-1.jpg"
  ],
  "steps": [
   "Get on your hands and knees, walk your hands in front of you.",
   "Lower your buttocks down to sit on your heels. Let your arms drag along the floor as you sit back to stretch your entire spine.",
   "Once you settle onto your heels, bring your hands next to your feet and relax. \"breathe\" into your back. Rest your forehead on the floor. Avoid this position if you have knee problems."
  ],
  "primary": [
   "lower back"
  ],
  "secondary": [
   "glutes",
   "middle back"
  ],
  "equipment": null
 },
 "core": {
  "combo": [
   "deadbug",
   "sideplank"
  ]
 }
};
export const TEXT_DEMOS = [[/farmer/i, "farmer"], [/skipping \(|skipping —|^skipping/i, "rope"], [/jumping jack/i, "jacks"], [/leg raise/i, "legraise"], [/side plank/i, "sideplank"], [/(^|[^e] )plank/i, "plank"], [/dead bug/i, "deadbug"], [/arm circle/i, "armcircle"], [/^push-ups/i, "pushup"], [/cat-cow/i, "catcow"], [/bodyweight squat/i, "bwsquat"], [/walking lunge/i, "lunge"], [/glute bridge/i, "bridge"], [/hip flexor/i, "hipflexor"], [/child's pose/i, "child"]];
export function demosForText(t) { return [...new Set(TEXT_DEMOS.filter(([re]) => re.test(t || "")).map(([, k]) => k))].filter((k) => DEMOS[k]); }

// Written how-tos for moves without a public-domain demo (no animation; text only).
// Pelvic floor: NHS "Pelvic floor exercises" + Mayo Clinic "Kegel exercises for men".
// Belly breathing: Cleveland Clinic "Diaphragmatic breathing". Others: standard coaching cues.
const T = (title, primary, steps, note, source) => ({ title, primary, secondary: [], steps, note, source: source || "Standard coaching cues", text: true });
Object.assign(DEMOS, {
  kegel: T("Kegels (pelvic floor squeeze)", ["pelvic floor"], [
    "Find the muscle: it's the one you'd use to stop peeing midstream or hold in wind. Only use that test once to find it, not as the exercise.",
    "Empty your bladder first. Lie on your back with knees bent, or sit. Keep breathing normally.",
    "Squeeze and lift the muscle up and in. Hold for 5 seconds, then fully relax for 5 seconds.",
    "Do 10 squeezes. Then do 10 quick squeezes (1 second on, 1 off).",
    "Keep your bum, thighs and belly relaxed. If they tense up, you're using the wrong muscles.",
    "Build up to holding 10 seconds. Do 3 sets a day; results show after a few weeks.",
  ], "Nothing should move on the outside. Breathing stays easy the whole time.", "NHS and Mayo Clinic pelvic floor guidance"),
  belly: T("Belly breathing", ["diaphragm", "pelvic floor"], [
    "Lie on your back with knees bent, or sit tall. One hand on your chest, one on your belly.",
    "Breathe in slowly through your nose for about 4 seconds. Your belly hand rises; your chest hand stays still.",
    "As you breathe in, let the pelvic floor soften and drop. Don't push.",
    "Breathe out slowly through pursed lips for about 6 seconds. Belly falls.",
    "Repeat 5 slow breaths.",
  ], "Used here to fully relax the pelvic floor after kegels.", "Cleveland Clinic diaphragmatic breathing"),
  scappu: T("Scapular push-ups", ["upper back", "serratus"], [
    "Start in a high plank, hands under shoulders, arms straight and locked.",
    "Keeping your arms straight, let your chest sink so your shoulder blades pinch together.",
    "Push the floor away so your shoulder blades spread apart and your upper back rounds slightly.",
    "That's one rep. The movement is small, only a few centimetres. Elbows never bend.",
  ]),
  superman: T("Supermans", ["lower back", "glutes"], [
    "Lie face down, arms straight out in front, legs straight.",
    "Squeeze your glutes and lift your arms, chest and legs a few centimetres off the floor at the same time.",
    "Look at the floor, not forward, to keep your neck neutral.",
    "Hold 2 seconds at the top, lower slowly. Repeat.",
  ], "Lift only as high as feels comfortable in the lower back."),
  yt: T("Prone Y-T raises", ["rear delts", "mid back"], [
    "Lie face down on the floor or an incline bench, arms hanging, thumbs up.",
    "Y: raise straight arms up and out to a Y shape at about ear height. Squeeze the shoulder blades down and back. Lower slowly.",
    "T: raise straight arms out to the sides to make a T. Squeeze the shoulder blades together. Lower slowly.",
    "Do the reps for Y, then for T. No weight or very light plates.",
  ]),
  legswing: T("Leg swings", ["hips", "hamstrings"], [
    "Stand side-on to a wall or rack and hold it for balance.",
    "Swing the outside leg forward and back like a pendulum, keeping it fairly straight. Let the range grow each swing.",
    "Then face the wall and swing the leg side to side across your body.",
    "Keep your torso tall and still; the motion comes from the hip.",
  ]),
  pike: T("Pike push-ups", ["shoulders", "triceps"], [
    "Start in a push-up position, then walk your feet in and lift your hips high so your body makes an upside-down V.",
    "Hands a little wider than shoulders, head between your arms.",
    "Bend the elbows and lower the top of your head toward the floor just in front of your hands.",
    "Press back up to straight arms. Keep the hips high the whole time.",
  ], "Feet on a bench makes it harder."),
  birddog: T("Bird dogs", ["core", "lower back", "glutes"], [
    "Start on hands and knees: hands under shoulders, knees under hips, back flat.",
    "Brace your belly. Reach one arm forward and the opposite leg straight back until both are level with your body.",
    "Don't let the hips tip or the back arch. Hold 2 seconds.",
    "Return slowly and switch sides. That's one rep per side.",
  ]),
  ninety: T("90/90 hip switches", ["hips"], [
    "Sit on the floor, knees bent at 90°, both legs falling to one side: front shin across your body, back shin out to the side.",
    "Sit tall with hands behind you for support if needed.",
    "Keeping feet on the floor, rotate both knees over to the other side so the legs swap into the mirror 90/90 position.",
    "Move slowly and keep the chest up. Switch back and forth for the time.",
  ]),
  cardio: T("Steady cardio", ["heart", "lungs"], [
    "Any steady activity works: brisk walk, incline walk, cycling, easy jog, rower.",
    "Keep a pace where you can talk in full sentences but couldn't sing. This is zone 2.",
    "If you can't talk, slow down. If you could sing, speed up.",
    "30–40 minutes without stopping.",
  ], "Builds the engine and helps recovery without hurting your lifting.", "Talk test (American Heart Association)"),
  pigeon: T("Pigeon stretch", ["glutes", "hips"], [
    "From hands and knees, bring your right knee forward behind your right wrist, shin angled across your body.",
    "Slide the left leg straight back, top of the foot on the floor.",
    "Square your hips toward the front. Stay up on your hands, or lower onto forearms for more stretch.",
    "Breathe slowly and hold 45 s, then switch sides.",
  ], "Feel it in the outside of the hip and glute, never in the knee. Knee pain: put a pillow under the hip."),
  deepsquat: T("Deep squat hold", ["hips", "ankles"], [
    "Feet shoulder-width or a bit wider, toes turned out slightly.",
    "Sit down as low as you can between your heels, keeping heels on the floor and chest up.",
    "Push the knees out with your elbows, hands together in front.",
    "Relax and breathe there for 45 s. Hold a doorframe or rack if you tip back.",
  ], "Heels lifting? Put a small plate under them."),
  openbook: T("Open-book rotations", ["upper back", "chest"], [
    "Lie on your side, knees bent to 90° and stacked, arms straight out in front with palms together.",
    "Keep the knees glued together. Lift the top arm and rotate it over to the other side, following your hand with your eyes.",
    "Let the upper back open toward the floor behind you. Breathe out at the end.",
    "Return slowly. Do all reps, then switch sides.",
  ]),
  ramp: T("Ramp-up sets", ["warm-up"], [
    "Before your first working set, do 2 lighter sets of the first lift.",
    "Set 1: about 50% of your working weight for 8 easy reps.",
    "Set 2: about 75% for 3–5 reps.",
    "Rest a minute, then start the real sets.",
  ]),
});
TEXT_DEMOS.push([/^kegels/i, "kegel"], [/belly breathing/i, "belly"], [/scapular push/i, "scappu"], [/superman/i, "superman"], [/y-t raise/i, "yt"], [/leg swing/i, "legswing"], [/pike push/i, "pike"], [/bird dog/i, "birddog"], [/90\/90/i, "ninety"], [/steady cardio/i, "cardio"], [/pigeon/i, "pigeon"], [/deep squat hold/i, "deepsquat"], [/open-book/i, "openbook"], [/ramp-up set/i, "ramp"]);

// Looping demo videos (YouTube embeds, allowed by YouTube's terms). PureGym's 10–25 s how-to clips; pull-over from ScottHermanFitness.
export const VIDEOS = {"bench": ["CjHIKDQ4RQo", "PureGym"], "incdb": ["oZVCBM9f8Eo", "PureGym"], "fly": ["Nhvz9EzdJ4U", "PureGym"], "cgbench": ["DzA2xZhDGeo", "PureGym"], "ohext": ["9wxRhONFsRA", "PureGym"], "row": ["FsK19s8eGFs", "PureGym"], "dbrow": ["ZRSGpBUVcNw", "PureGym"], "pullover": ["tpLnfSQJ0gg", "ScottHermanFitness"], "bbcurl": ["N5x5M1x1Gd0", "PureGym"], "hammer": ["B4RznoFvTl4", "PureGym"], "squat": ["rrJIyZGlK8c", "PureGym"], "bss": ["TEXl2b3__S4", "PureGym"], "stepup": ["DxUNi119Qzs", "PureGym"], "goblet": ["zBV3ceGyAxw", "PureGym"], "calf": ["Zep-wKHWkNM", "PureGym"], "ohp": ["-5MmFTKLC-0", "PureGym"], "dbsp": ["TsduLWuhlFM", "PureGym"], "lat": ["z-kOn7flIZg", "PureGym"], "rdf": ["nlkF7_2O_Lw", "PureGym"], "shrug": ["larn3Asl6oM", "PureGym"], "dl": ["GxsLrTzyGUU", "PureGym"], "rdl": ["zU-f6DMCdAI", "PureGym"], "thrust": ["aweBS7K71l8", "PureGym"], "slrdl": ["hk80eAoQshc", "PureGym"], "deadbug": ["9RK9UUgKIQE", "PureGym"], "sideplank": ["Oe9Tp9SvTCE", "PureGym"], "plank": ["q4rDeHYMcIg", "PureGym"], "pushup": ["Env8gAr_QnE", "PureGym"], "farmer": ["8OtwXwrJizk", "PureGym"], "bridge": ["tqp5XQPpTxY", "PureGym"], "lunge": ["mAgbXQdd4LM", "PureGym"], "bwsquat": ["l83R5PblSMA", "PureGym"], "catcow": ["CE_5RWjFA3Q", "PureGym"], "rope": ["yXIy2ueZtmY", "PureGym"], "jacks": ["ttVmvj88Zwc", "PureGym"], "hipflexor": ["iZ1eZBY4fwM", "PureGym"], "pigeon": ["wePPX_zzYKY", "PureGym"], "superman": ["kTMBsUwEGPM", "PureGym"], "pike": ["9NLyrC2joJs", "PureGym"], "legswing": ["difYoBtZi2s", "PureGym"], "ninety": ["f_7qIPxw6nE", "PureGym"], "yt": ["gDHQX1iend4", "PureGym"]};
for (const [k, [id, by]] of Object.entries(VIDEOS)) if (DEMOS[k]) Object.assign(DEMOS[k], { video: id, videoBy: by });

// v2 routine additions (Dec 2026)
Object.assign(DEMOS, {
  dbbench: T("Flat DB bench press", ["chest"], [
    "Sit on the end of the bench with the dumbbells on your thighs. Lie back and kick them up to your chest one at a time.",
    "Press them up over your chest, palms facing your feet or slightly turned in. Feet flat, shoulder blades pinched back and down.",
    "Lower slowly (about 2–3 s) until the dumbbells are beside your chest and you feel a stretch across the pecs.",
    "Press back up until the arms are straight. Don't clank the dumbbells together.",
    "To finish, bring them to your chest and sit up with your knees, not your shoulders.",
  ], "Safe to go close to failure alone: you can drop the dumbbells to the side."),
  csrow: T("Chest-supported DB row", ["upper back", "lats"], [
    "Set the bench to about 30–45°. Lie face down with your chest on the pad, a dumbbell in each hand, arms hanging straight.",
    "Let the shoulder blades spread forward at the bottom for a full stretch.",
    "Row both elbows back toward your hips, squeezing the shoulder blades together. Keep your chest on the pad.",
    "Lower slowly to a full stretch. No jerking with the legs.",
  ], "The bench takes your lower back out of it, so all the effort goes into the back muscles."),
  inccurl: T("Incline DB curl", ["biceps"], [
    "Set the bench to about 45–60°. Sit back with a dumbbell in each hand, arms hanging straight down behind your torso.",
    "Keep the upper arms still and curl the dumbbells up, turning the palms up.",
    "Squeeze at the top, then lower slowly all the way until the arms are fully straight and the biceps are stretched.",
    "Don't swing the shoulders forward to lift the weight.",
  ], "Arms behind the body put the biceps in a long, stretched position, which research links to more growth."),
  fourbyfour: T("Norwegian 4×4 intervals", ["heart", "lungs"], [
    "Warm up 10 minutes easy.",
    "Go hard for 4 minutes: about 85–95% of max heart rate, breathing heavily, you can only say a few words.",
    "Recover for 3 minutes at an easy pace (keep moving).",
    "Repeat for 4 hard rounds in total, then cool down 5 minutes.",
    "Any mode works: running, hill or stair walking, cycling, skipping.",
  ], "Once a week. The hard bouts should feel tough but even across all four rounds.", "Helgerud et al. 2007 (Med Sci Sports Exerc)"),
});
TEXT_DEMOS.push([/4×4|4x4/i, "fourbyfour"]);
Object.assign(VIDEOS, { dbbench: ["AduT4Eq-iP0", "PureGym"], csrow: ["Nx0TzjgsI-0", "PureGym"], inccurl: ["XVQBeug_9LU", "PureGym"], calf: ["IphGZ8OlfYg", "PureGym"] });
for (const k of ["dbbench", "csrow", "inccurl", "calf"]) Object.assign(DEMOS[k], { video: VIDEOS[k][0], videoBy: VIDEOS[k][1] });

// Warm-up variations (v2, 17 Dec): harder push-ups + clinically tested pelvic floor training.
Object.assign(DEMOS, {
  declinepu: T("Decline push-ups", ["upper chest", "shoulders", "triceps"], [
    "Put your feet on the bench and your hands on the floor, a little wider than shoulders.",
    "Body in one straight line from heels to head; squeeze glutes and brace.",
    "Lower until your chest is just above the floor, elbows about 45° from your body.",
    "Push back up to straight arms.",
  ], "Feet higher = harder and more upper-chest.", "Kikuchi & Nakazato 2017 (push-ups grew chest + triceps like bench press)"),
  diamondpu: T("Diamond push-ups", ["triceps", "chest"], [
    "Hands together under your chest, thumbs and index fingers touching to make a diamond.",
    "Body straight, feet together or hip-width.",
    "Lower until your chest touches your hands, elbows tucked close to your sides.",
    "Press back up to straight arms.",
  ], "Wrists complain? Turn the hands slightly out or do close-grip on dumbbells.", "Kikuchi & Nakazato 2017 (push-ups grew chest + triceps like bench press)"),
  deficitpu: T("Deficit push-ups", ["chest", "shoulders", "triceps"], [
    "Hold two dumbbells on the floor (hex dumbbells are steadiest), shoulder-width, as handles.",
    "Body straight from heels to head.",
    "Lower slowly until your chest goes below the level of your hands for a deep chest stretch.",
    "Push back up. Keep the wrists straight over the handles.",
  ], "The extra depth stretches the chest more than a normal push-up.", "Kikuchi & Nakazato 2017 (push-ups grew chest + triceps like bench press)"),
  archerpu: T("Archer push-ups", ["chest", "triceps", "shoulders"], [
    "Hands very wide (about twice shoulder width), fingers turned slightly out.",
    "Lower toward your right hand, bending the right elbow while the left arm stays almost straight and slides out to the side.",
    "Push back up to the middle. Next rep, go to the left side.",
    "6 per side. Keep the hips level and the body straight.",
  ], "A step toward one-arm push-ups.", "Kikuchi & Nakazato 2017 (push-ups grew chest + triceps like bench press)"),
  pfmax: T("Pelvic floor max holds (Dorey protocol)", ["pelvic floor"], [
    "Find the muscle: tighten as if stopping the flow of urine and holding in wind. In a mirror the base of the penis pulls in and the testicles lift.",
    "Lying: on your back, knees bent and apart. Squeeze as hard as you can and hold (build up to 10 s). Relax fully for 10 s. Do 3.",
    "Sitting: on a chair, knees apart. Lift the pelvic floor up off the seat without lifting your bum. Hold as hard as you can. Do 3.",
    "Standing: feet apart. Squeeze and lift as hard as you can and hold. Do 3. Standing is the hardest position.",
    "Don't hold your breath, pull in your belly or clench your bum.",
    "In the trial this was done morning and evening, every day, for 3–6 months.",
  ], "Each hold is a maximum squeeze, which is what makes it work even if normal kegels feel easy. Make it harder by holding longer, not by adding reps.", "Dorey et al. 2004, Br J Gen Pract (RCT): 40% of men with ED regained normal erections, 35% improved"),
  pfquick: T("Pelvic floor quick squeezes + walking lift", ["pelvic floor"], [
    "Quick squeezes: tighten the pelvic floor as hard and fast as you can, then let go fully. 10 in a row = 1 set. Do 3 sets.",
    "Every squeeze is a full, maximum effort; rest a few seconds between sets.",
    "Walking lift: walk around for 1 minute while holding a light lift (about half effort) of the pelvic floor.",
    "Keep breathing; bum, thighs and belly stay relaxed.",
  ], "Fast squeezes train the reflex that controls ejaculation; the walking lift trains it during real movement.", "Dorey et al. 2004 (walking lift); Pastore et al. 2014, Ther Adv Urol (pelvic floor training for premature ejaculation)"),
  preacher: T("Bench preacher curl", ["biceps"], [
    "Set the bench back upright (about 60–75°). Stand or kneel behind it and drape your upper arm over the top pad, armpit snug against it.",
    "Hold a dumbbell with the palm up and the arm almost straight.",
    "Curl up, keeping the back of the upper arm on the pad. Stop just before the forearm is vertical.",
    "Lower slowly (about 3 s) all the way to a full stretch. The bottom half is the part that grows the biceps most.",
    "Do all reps on one arm, then switch.",
  ], "The pad stops you swinging and loads the biceps hardest when stretched."),
});
TEXT_DEMOS.push([/decline push/i, "declinepu"], [/diamond push/i, "diamondpu"], [/deficit push/i, "deficitpu"], [/archer push/i, "archerpu"], [/pelvic floor max/i, "pfmax"], [/pelvic floor quick/i, "pfquick"]);
VIDEOS.preacher = ["02TvQZiVdic", "Men's Health"];
Object.assign(DEMOS.preacher, { video: VIDEOS.preacher[0], videoBy: VIDEOS.preacher[1] });
