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
