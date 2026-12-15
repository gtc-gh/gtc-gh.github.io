// CVBench demo: one question per task.
// Images from the CVBench release; MultiviewX images are adapted from MultiviewX (CC BY-SA 4.0).
window.CVBENCH_DEMO = [
  {
    "split": "spatial",
    "number": 385,
    "label": "Counting",
    "task": "Cross-View Distinct Human Counting",
    "grain": "Coarse-grained",
    "dataset": "M3GYM",
    "question": "How many unique individuals can be identified in the gym by cross-referencing all available camera views, including those only visible in reflections or at the frame edges?",
    "options": [
      [
        "A",
        "None of the answers"
      ],
      [
        "B",
        "8"
      ],
      [
        "C",
        "7"
      ],
      [
        "D",
        "6"
      ],
      [
        "E",
        "9"
      ]
    ],
    "gt": "D",
    "dir": "static/demo/s385",
    "views": 4
  },
  {
    "split": "spatial",
    "number": 186,
    "label": "Identity",
    "task": "Cross-View Identity Association",
    "grain": "Coarse-grained",
    "dataset": "MultiviewX",
    "question": "Identify the individual labeled as Person 18 in View 4. Which label refers to the same unique individual in View 2?",
    "options": [
      [
        "A",
        "Person 15"
      ],
      [
        "B",
        "Person 28"
      ],
      [
        "C",
        "None of the answers"
      ],
      [
        "D",
        "Person 27"
      ],
      [
        "E",
        "Person 11"
      ]
    ],
    "gt": "A",
    "dir": "static/demo/s186",
    "views": 4,
    "som": true
  },
  {
    "split": "spatial",
    "number": 938,
    "label": "Contact",
    "task": "Cross-View Contact Recognition",
    "grain": "Coarse-grained",
    "dataset": "MultiHuman",
    "question": "Based on the visual evidence from all perspectives, are the man in the light blue shirt and the man in the black vest in actual physical contact?",
    "options": [
      [
        "A",
        "None of the answers"
      ],
      [
        "B",
        "No, they are just reaching toward each other with a small gap."
      ],
      [
        "C",
        "Yes, they are touching hands/wrists."
      ],
      [
        "D",
        "Only the man in the vest is making contact with the other man's shoulder."
      ],
      [
        "E",
        "No, their hands are close but merely overlapping from some angles."
      ]
    ],
    "gt": "C",
    "dir": "static/demo/s938",
    "views": 4,
    "som": true
  },
  {
    "split": "spatial",
    "number": 501,
    "label": "Occlusion",
    "task": "Cross-View Body-Part Occlusion",
    "grain": "Fine-grained",
    "dataset": "Wildtrack",
    "question": "Is the lower body of the man pulling the black rolling suitcase fully visible in all perspectives where he is present on the plaza?",
    "options": [
      [
        "A",
        "No, his lower legs are occluded by his luggage."
      ],
      [
        "B",
        "No, his lower body is occluded by the woman in the green jacket in all views."
      ],
      [
        "C",
        "None of the answers"
      ],
      [
        "D",
        "No, his lower legs are occluded by a circular concrete planter in one of the views."
      ],
      [
        "E",
        "Yes, his entire body is clearly visible in every perspective."
      ]
    ],
    "gt": "A",
    "dir": "static/demo/s501",
    "views": 4
  },
  {
    "split": "spatial",
    "number": 55,
    "label": "Body-Part Contact",
    "task": "Cross-View Body-Part Contact",
    "grain": "Fine-grained",
    "dataset": "Ego-Exo4D",
    "question": "Is the cook's left hand in precise physical contact with the handle of the cooking pan?",
    "options": [
      [
        "A",
        "No, the hand is hovering just above the handle."
      ],
      [
        "B",
        "Yes, but the hand is touching the hot stove surface instead."
      ],
      [
        "C",
        "Yes, the hand is gripping the handle."
      ],
      [
        "D",
        "No, the hand is resting on the countertop."
      ],
      [
        "E",
        "None of the answers"
      ]
    ],
    "gt": "C",
    "dir": "static/demo/s55",
    "views": 4
  },
  {
    "split": "spatial",
    "number": 9,
    "label": "Action Counting",
    "task": "Cross-View Action Counting",
    "grain": "Fine-grained",
    "dataset": "M3GYM",
    "question": "Across the entire scene, how many individuals are currently performing the action of sitting on their mats and holding their own feet with both hands?",
    "options": [
      [
        "A",
        "4"
      ],
      [
        "B",
        "2"
      ],
      [
        "C",
        "3"
      ],
      [
        "D",
        "None of the answers"
      ],
      [
        "E",
        "5"
      ]
    ],
    "gt": "C",
    "dir": "static/demo/s9",
    "views": 4
  },
  {
    "split": "temporal",
    "number": 74,
    "label": "Trajectory",
    "task": "Cross-View Trajectory Summarization",
    "grain": "Coarse-grained",
    "dataset": "Wildtrack",
    "question": "Describe the complete trajectory of the man wearing a maroon jacket who enters the scene during the sequence.",
    "options": [
      [
        "A",
        "He enters from the left edge, walks to the center, and then sits down near the red truck."
      ],
      [
        "B",
        "He enters from the right edge near the stairs, walks across the plaza towards the center-right, passing behind a group of people."
      ],
      [
        "C",
        "He starts at the top of the stairs, walks down, and remains stationary at the base."
      ],
      [
        "D",
        "He enters from the right edge near the stairs, walks across the plaza towards the center-left, passing behind a group of people."
      ],
      [
        "E",
        "None of the answers"
      ]
    ],
    "gt": "B",
    "dir": "static/demo/t74",
    "views": 4,
    "frames": 8
  },
  {
    "split": "temporal",
    "number": 28,
    "label": "Repetition Counting",
    "task": "Cross-View Repetition Counting",
    "grain": "Coarse-grained",
    "dataset": "EgoHumans",
    "question": "How many times does the fencer with the rainbow socks perform a full forward jumping lunge or attack during this sequence?",
    "options": [
      [
        "A",
        "0"
      ],
      [
        "B",
        "2"
      ],
      [
        "C",
        "1"
      ],
      [
        "D",
        "3"
      ],
      [
        "E",
        "None of the answers"
      ]
    ],
    "gt": "B",
    "dir": "static/demo/t28",
    "views": 4,
    "frames": 6
  },
  {
    "split": "temporal",
    "number": 382,
    "label": "Motion",
    "task": "Cross-View Motion Recognition",
    "grain": "Coarse-grained",
    "dataset": "MvMHAT",
    "question": "What is the primary interactive behavior between the person in the green jacket and the person in the long black coat?",
    "options": [
      [
        "A",
        "Engaging in a physical fight."
      ],
      [
        "B",
        "Jogging in opposite directions."
      ],
      [
        "C",
        "Passing each other without any interaction."
      ],
      [
        "D",
        "None of the answers"
      ],
      [
        "E",
        "Meeting for a high-five or hand greeting."
      ]
    ],
    "gt": "C",
    "dir": "static/demo/t382",
    "views": 4,
    "frames": 6
  },
  {
    "split": "temporal",
    "number": 26,
    "label": "Body-Part Repetition",
    "task": "Cross-View Body-Part Repetition Counting",
    "grain": "Fine-grained",
    "dataset": "M3GYM",
    "question": "How many distinct downward nodding or tucking motions does the head of the woman in the purple tank top make across the sequence?",
    "options": [
      [
        "A",
        "None of the answers"
      ],
      [
        "B",
        "1"
      ],
      [
        "C",
        "3"
      ],
      [
        "D",
        "2"
      ],
      [
        "E",
        "0"
      ]
    ],
    "gt": "D",
    "dir": "static/demo/t26",
    "views": 4,
    "frames": 10
  },
  {
    "split": "temporal",
    "number": 36,
    "label": "Body-Part Action Order",
    "task": "Cross-View Body-Part Action Order",
    "grain": "Fine-grained",
    "dataset": "Ego-Exo4D",
    "question": "What is the sequence of actions performed by the right arm of the person in the red shirt?",
    "options": [
      [
        "A",
        "Working inside the white bin, then lifting the hand to adjust their face/glasses, then returning the hand to the bin."
      ],
      [
        "B",
        "Working inside the white bin, then reaching for the red stool, then lifting the hand to the face."
      ],
      [
        "C",
        "Wiping hands with a white cloth, then reaching to her left to clean the green cutting board."
      ],
      [
        "D",
        "Lifting the hand to the face, then reaching for the digital scale, then placing an item in the bin."
      ],
      [
        "E",
        "None of the answers"
      ]
    ],
    "gt": "C",
    "dir": "static/demo/t36",
    "views": 4,
    "frames": 10
  },
  {
    "split": "temporal",
    "number": 111,
    "label": "Body-Part Contact",
    "task": "Cross-View Body-Part Contact Recognition",
    "grain": "Fine-grained",
    "dataset": "Ego-Exo4D",
    "question": "During the sequence, does the brush in the man's right hand make physical contact with the bicycle components?",
    "options": [
      [
        "A",
        "No, the man is carefully hovering the brush just above the surface to avoid scratching the finish."
      ],
      [
        "B",
        "Yes, continuous contact is maintained with the cassette gears during each downward scrubbing stroke throughout the sequence."
      ],
      [
        "C",
        "Yes, but contact is only made once at the very end of the sequence (image 10)."
      ],
      [
        "D",
        "None of the answers"
      ],
      [
        "E",
        "Yes, contact occurs only with the rubber tire and not with the metallic gears."
      ]
    ],
    "gt": "B",
    "dir": "static/demo/t111",
    "views": 4,
    "frames": 10
  }
];
