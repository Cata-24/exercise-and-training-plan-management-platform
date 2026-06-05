let trainings;
let exercises;

trainings = [
  {
    "id": 1,
    "name": "Upper Body Strength",
    "description": "Focus on building upper body muscle strength with compound movements that target the chest, back, shoulders, and arms, promoting balanced development and improved overall power.",
    "duration": "10",
    "location": "Gym",
    "date": "Mar 25, 2025",
    "exercisesType": [
      "cardio",
      "strength",
      "flexibility",
      "balance"
    ],
    "phases": [
      {
        "name": "Foundation",
        "description": "Focus on form and basic movements practices",
        "weeklyFrequency": 3,
        "executionTime": 45,
        "durationWeeks": 2,
        "exercises": [
          {
            "exerciseId": 1,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 2,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 3,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Progressive Overload",
        "description": "Increase weight and volume gradually to build strength",
        "weeklyFrequency": 4,
        "executionTime": 60,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 4,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Peak Performance",
        "description": "Maximun intensity and advanced techniques",
        "weeklyFrequency": 4,
        "executionTime": 70,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 5,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              }
            ]
          }
        ]
      }
    ],
    "progressive": true
  },
  {
    "id": 2,
    "name": "Athletic Performance",
    "description": "Focus on improving athletic performance with sport-specific training ...",
    "duration": "9",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "balance"
    ],
    "phases": [
      {
        "name": "Speed & Agility",
        "description": "Build quick directional changes and sprint speed",
        "weeklyFrequency": 3,
        "executionTime": 50,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 4,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 6,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Endurance Building",
        "description": "Increase aerobic capacity and sustained performance",
        "weeklyFrequency": 3,
        "executionTime": 55,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 7,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 8,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Competition Prep",
        "description": "Simulate competition conditions and sport-specific drills",
        "weeklyFrequency": 4,
        "executionTime": 60,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 5,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              }
            ]
          },
          {
            "exerciseId": 9,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      }
    ],
    "progressive": true
  },
  {
    "id": 3,
    "name": "Boxing Training",
    "description": "Focus on boxing techniques and footwork with high-intensity drills ...",
    "duration": "8",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "strength"
    ],
    "phases": [
      {
        "name": "Fundamentals",
        "description": "Learn proper stance, guard, and basic punch techniques",
        "weeklyFrequency": 3,
        "executionTime": 45,
        "durationWeeks": 2,
        "exercises": [
          {
            "exerciseId": 10,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 11,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              }
            ]
          }
        ]
      },
      {
        "name": "Combination Work",
        "description": "Develop punch combinations and footwork patterns",
        "weeklyFrequency": 4,
        "executionTime": 55,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 12,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              }
            ]
          },
          {
            "exerciseId": 13,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              }
            ]
          }
        ]
      },
      {
        "name": "Sparring Prep",
        "description": "High-intensity drills and simulated boxing rounds",
        "weeklyFrequency": 4,
        "executionTime": 60,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 14,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              }
            ]
          },
          {
            "exerciseId": 15,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      }
    ],
    "progressive": true
  },
  {
    "id": 4,
    "name": "Pilates Core",
    "description": "Focus on core strength and stability through pilates exercises ...",
    "duration": "5",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "strength",
      "flexibility",
      "balance"
    ],
    "phases": [
      {
        "name": "Core Activation",
        "description": "Activate and engage core muscles with foundational moves",
        "weeklyFrequency": 3,
        "executionTime": 40,
        "durationWeeks": 2,
        "exercises": [
          {
            "exerciseId": 1,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 3,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Strength & Stability",
        "description": "Build core strength through progressive resistance",
        "weeklyFrequency": 4,
        "executionTime": 50,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 2,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 4,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      }
    ],
    "progressive": true
  },
  {
    "id": 5,
    "name": "Swimming Fitness",
    "description": "Focus on full-body conditioning with swimming and water exercises ...",
    "duration": "9",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "strength",
      "flexibility"
    ],
    "phases": [
      {
        "name": "Water Acclimation",
        "description": "Get comfortable in water and learn proper breathing technique",
        "weeklyFrequency": 3,
        "executionTime": 45,
        "durationWeeks": 2,
        "exercises": [
          {
            "exerciseId": 1,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 2,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Stroke Development",
        "description": "Build proficiency in various swimming strokes",
        "weeklyFrequency": 3,
        "executionTime": 50,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 3,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 4,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Endurance Swimming",
        "description": "Build aerobic capacity with longer distances and intervals",
        "weeklyFrequency": 4,
        "executionTime": 55,
        "durationWeeks": 4,
        "exercises": [
          {
            "exerciseId": 5,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              }
            ]
          },
          {
            "exerciseId": 6,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      }
    ],
    "progressive": true
  },
  {
    "id": 6,
    "name": "CrossFit WODs",
    "description": "Focus on functional movements and metabolic conditioning, with varied workouts of the day ...",
    "duration": "8",
    "date": "Apr 15, 2025",
    "exercisesType": [
      "cardio",
      "strength",
      "flexibility",
      "balance"
    ],
    "phases": [
      {
        "name": "Movement Mastery",
        "description": "Master fundamental CrossFit movements with focus on form",
        "weeklyFrequency": 4,
        "executionTime": 50,
        "durationWeeks": 2,
        "exercises": [
          {
            "exerciseId": 5,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              }
            ]
          },
          {
            "exerciseId": 6,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 7,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Metabolic Conditioning",
        "description": "High-intensity interval workouts to build cardiovascular fitness",
        "weeklyFrequency": 4,
        "executionTime": 55,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 8,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 9,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Advanced WODs",
        "description": "Complex movement combinations and challenging metabolic challenges",
        "weeklyFrequency": 5,
        "executionTime": 60,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 11,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              }
            ]
          },
          {
            "exerciseId": 13,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              }
            ]
          }
        ]
      }
    ],
    "progressive": true
  },
  {
    "id": 7,
    "name": "Parkour Movement",
    "description": "Focus on dynamic movement and obstacle navigation training ...",
    "duration": "8",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "strength",
      "flexibility",
      "balance"
    ],
    "exercises": [
      {
        "exerciseId": 7,
        "sets": [
          {
            "setId": 1,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 2,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 3,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          }
        ]
      },
      {
        "exerciseId": 8,
        "sets": [
          {
            "setId": 1,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 2,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 3,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          }
        ]
      },
      {
        "exerciseId": 5,
        "sets": [
          {
            "setId": 1,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90,
            "weight": 10
          },
          {
            "setId": 2,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90,
            "weight": 10
          },
          {
            "setId": 3,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90,
            "weight": 10
          }
        ]
      },
      {
        "exerciseId": 6,
        "sets": [
          {
            "setId": 1,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 2,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 3,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          }
        ]
      }
    ],
    "progressive": false
  },
  {
    "id": 8,
    "name": "Dance Cardio",
    "description": "Focus on cardiovascular fitness through rhythmic dance movements ...",
    "duration": "8",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "balance"
    ],
    "phases": [
      {
        "name": "Basic Steps",
        "description": "Learn foundational dance steps and rhythm coordination",
        "weeklyFrequency": 3,
        "executionTime": 45,
        "durationWeeks": 2,
        "exercises": [
          {
            "exerciseId": 3,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 4,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Choreography",
        "description": "Master dance sequences and combinations",
        "weeklyFrequency": 4,
        "executionTime": 50,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 7,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 8,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      }
    ],
    "progressive": true
  },
  {
    "id": 9,
    "name": "Martial Arts Basics",
    "description": "Focus on martial arts fundamentals and combat techniques ...",
    "duration": "8",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "strength",
      "balance"
    ],
    "phases": [
      {
        "name": "Stance & Form",
        "description": "Learn proper stance, balance, and basic striking techniques",
        "weeklyFrequency": 3,
        "executionTime": 45,
        "durationWeeks": 2,
        "exercises": [
          {
            "exerciseId": 1,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 3,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Technique Development",
        "description": "Develop combinations and defensive moves",
        "weeklyFrequency": 4,
        "executionTime": 50,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 2,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 4,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      }
    ],
    "progressive": true
  },
  {
    "id": 10,
    "name": "Kettlebell Training",
    "description": "Focus on dynamic strength and conditioning with kettlebell exercises ...",
    "duration": "8",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "strength",
      "flexibility"
    ],
    "phases": [
      {
        "name": "Grip & Control",
        "description": "Build grip strength and kettlebell handling skills",
        "weeklyFrequency": 3,
        "executionTime": 45,
        "durationWeeks": 2,
        "exercises": [
          {
            "exerciseId": 5,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              }
            ]
          },
          {
            "exerciseId": 6,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Dynamic Movements",
        "description": "Master kettlebell swings, snatches, and ballistic movements",
        "weeklyFrequency": 4,
        "executionTime": 50,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 7,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 8,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      }
    ],
    "progressive": true
  },
  {
    "id": 11,
    "name": "TRX Suspension",
    "description": "Focus on bodyweight training using suspension equipment ...",
    "duration": "8",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "strength",
      "flexibility",
      "balance"
    ],
    "phases": [
      {
        "name": "Foundation Movements",
        "description": "Learn proper body alignment and basic suspension exercises",
        "weeklyFrequency": 3,
        "executionTime": 45,
        "durationWeeks": 2,
        "exercises": [
          {
            "exerciseId": 1,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 2,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Progressive Resistance",
        "description": "Increase difficulty through body angle and leverage manipulation",
        "weeklyFrequency": 4,
        "executionTime": 50,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 3,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 4,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      }
    ],
    "progressive": true
  },
  {
    "id": 12,
    "name": "Resistance Band Work",
    "description": "Focus on muscle activation and strength with resistance bands ...",
    "duration": "8",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "strength",
      "flexibility"
    ],
    "exercises": [
      {
        "exerciseId": 5,
        "sets": [
          {
            "setId": 1,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90,
            "weight": 10
          },
          {
            "setId": 2,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90,
            "weight": 10
          },
          {
            "setId": 3,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90,
            "weight": 10
          }
        ]
      },
      {
        "exerciseId": 6,
        "sets": [
          {
            "setId": 1,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 2,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 3,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          }
        ]
      },
      {
        "exerciseId": 1,
        "sets": [
          {
            "setId": 1,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 2,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 3,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          }
        ]
      },
      {
        "exerciseId": 2,
        "sets": [
          {
            "setId": 1,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 2,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 3,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          }
        ]
      }
    ],
    "progressive": false
  },
  {
    "id": 13,
    "name": "Olympic Lifting",
    "description": "Focus on explosive power and technique with olympic lift variations ...",
    "duration": "8",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "strength"
    ],
    "phases": [
      {
        "name": "Technical Foundation",
        "description": "Learn proper lifting mechanics and form for Olympic lifts",
        "weeklyFrequency": 3,
        "executionTime": 45,
        "durationWeeks": 2,
        "exercises": [
          {
            "exerciseId": 1,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 5,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              }
            ]
          }
        ]
      },
      {
        "name": "Speed & Power",
        "description": "Develop explosive power and rate of force development",
        "weeklyFrequency": 4,
        "executionTime": 55,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 4,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 7,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      }
    ],
    "progressive": true
  },
  {
    "id": 14,
    "name": "Powerlifting Basics",
    "description": "Focus on the three main lifts with progressive strength building ...",
    "duration": "8",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "strength"
    ],
    "phases": [
      {
        "name": "Big Three Fundamentals",
        "description": "Master squat, bench press, and deadlift form",
        "weeklyFrequency": 3,
        "executionTime": 50,
        "durationWeeks": 2,
        "exercises": [
          {
            "exerciseId": 2,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 5,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              }
            ]
          }
        ]
      },
      {
        "name": "Progressive Overload",
        "description": "Systematically increase strength and lifting capacity",
        "weeklyFrequency": 4,
        "executionTime": 60,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 1,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 6,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      }
    ],
    "progressive": true
  },
  {
    "id": 15,
    "name": "Running & Endurance",
    "description": "Focus on building running endurance and cardiovascular capacity ...",
    "duration": "8",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "balance"
    ],
    "phases": [
      {
        "name": "Base Building",
        "description": "Build aerobic base with steady-state running",
        "weeklyFrequency": 3,
        "executionTime": 45,
        "durationWeeks": 2,
        "exercises": [
          {
            "exerciseId": 4,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 7,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Tempo & Intervals",
        "description": "Improve running speed with tempo runs and intervals",
        "weeklyFrequency": 4,
        "executionTime": 50,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 3,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 8,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      }
    ],
    "progressive": true
  },
  {
    "id": 16,
    "name": "Gymnastics Skills",
    "description": "Focus on body control and movement skills through gymnastics ...",
    "duration": "8",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "strength",
      "flexibility",
      "balance"
    ],
    "phases": [
      {
        "name": "Basic Bodyweight Control",
        "description": "Develop fundamental strength and body awareness",
        "weeklyFrequency": 3,
        "executionTime": 45,
        "durationWeeks": 2,
        "exercises": [
          {
            "exerciseId": 1,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 3,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Skill Development",
        "description": "Learn handstands, cartwheel, and basic tumbling",
        "weeklyFrequency": 4,
        "executionTime": 50,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 2,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 6,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      }
    ],
    "progressive": true
  },
  {
    "id": 17,
    "name": "Cycling Training",
    "description": "Focus on leg strength and cardiovascular fitness through cycling ...",
    "duration": "8",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "strength"
    ],
    "phases": [
      {
        "name": "Cycling Base",
        "description": "Build cycling fitness and leg strength foundation",
        "weeklyFrequency": 3,
        "executionTime": 50,
        "durationWeeks": 2,
        "exercises": [
          {
            "exerciseId": 2,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 6,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Power & Endurance",
        "description": "Develop power output and cycling endurance",
        "weeklyFrequency": 4,
        "executionTime": 60,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 4,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 5,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              }
            ]
          }
        ]
      }
    ],
    "progressive": true
  },
  {
    "id": 18,
    "name": "Boxing Conditioning",
    "description": "Focus on cardio and explosive power for boxing training ...",
    "duration": "8",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "strength"
    ],
    "phases": [
      {
        "name": "Cardio Foundation",
        "description": "Build cardiovascular conditioning with steady-state work",
        "weeklyFrequency": 3,
        "executionTime": 45,
        "durationWeeks": 2,
        "exercises": [
          {
            "exerciseId": 4,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 7,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Explosive Power",
        "description": "Develop explosive power for punching and footwork",
        "weeklyFrequency": 4,
        "executionTime": 50,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 5,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              }
            ]
          },
          {
            "exerciseId": 1,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      }
    ],
    "progressive": true
  },
  {
    "id": 19,
    "name": "Recovery & Mobility",
    "description": "Focus on recovery techniques and mobility work for injury prevention ...",
    "duration": "8",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "strength",
      "flexibility",
      "balance"
    ],
    "phases": [
      {
        "name": "Active Recovery",
        "description": "Light movement and recovery techniques for rejuvenation",
        "weeklyFrequency": 3,
        "executionTime": 40,
        "durationWeeks": 2,
        "exercises": [
          {
            "exerciseId": 3,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 8,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Mobility & Flexibility",
        "description": "Improve range of motion and joint mobility",
        "weeklyFrequency": 3,
        "executionTime": 45,
        "durationWeeks": 2,
        "exercises": [
          {
            "exerciseId": 8,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 6,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      }
    ],
    "progressive": true
  },
  {
    "id": 20,
    "name": "Barre Fitness",
    "description": "Focus on lean muscle development with ballet-inspired movements ...",
    "duration": "8",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "strength",
      "flexibility",
      "balance"
    ],
    "exercises": [
      {
        "exerciseId": 2,
        "sets": [
          {
            "setId": 1,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 2,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 3,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          }
        ]
      },
      {
        "exerciseId": 3,
        "sets": [
          {
            "setId": 1,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 2,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 3,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          }
        ]
      },
      {
        "exerciseId": 1,
        "sets": [
          {
            "setId": 1,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 2,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 3,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          }
        ]
      },
      {
        "exerciseId": 6,
        "sets": [
          {
            "setId": 1,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 2,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 3,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          }
        ]
      }
    ],
    "progressive": false
  },
  {
    "id": 21,
    "name": "Aerobics Master",
    "description": "Focus on cardiovascular health with classic aerobic choreography ...",
    "duration": "8",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "balance"
    ],
    "exercises": [
      {
        "exerciseId": 4,
        "sets": [
          {
            "setId": 1,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 2,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 3,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          }
        ]
      },
      {
        "exerciseId": 7,
        "sets": [
          {
            "setId": 1,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 2,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 3,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          }
        ]
      },
      {
        "exerciseId": 3,
        "sets": [
          {
            "setId": 1,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 2,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 3,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          }
        ]
      },
      {
        "exerciseId": 8,
        "sets": [
          {
            "setId": 1,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 2,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 3,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          }
        ]
      }
    ],
    "progressive": false
  },
  {
    "id": 22,
    "name": "Lower Body Power",
    "description": "Focus on building lower body muscle strength with compound movements ...",
    "duration": "8",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "strength"
    ],
    "phases": [
      {
        "name": "Base Building",
        "description": "Build foundational strength with bodyweight and light weights",
        "weeklyFrequency": 3,
        "executionTime": 45,
        "durationWeeks": 2,
        "exercises": [
          {
            "exerciseId": 2,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 3,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Strength Development",
        "description": "Progressive overload with compound leg movements",
        "weeklyFrequency": 4,
        "executionTime": 55,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 4,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 5,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              }
            ]
          }
        ]
      },
      {
        "name": "Power & Explosiveness",
        "description": "Plyometric exercises and explosive movements for athletic power",
        "weeklyFrequency": 4,
        "executionTime": 60,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 6,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 7,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      }
    ],
    "progressive": true
  },
  {
    "id": 23,
    "name": "Core Stability",
    "description": "Focus on building core muscle strength with compound movements ...",
    "duration": "8",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "strength",
      "flexibility",
      "balance"
    ],
    "phases": [
      {
        "name": "Core Engagement",
        "description": "Learn to properly engage and activate core muscles",
        "weeklyFrequency": 3,
        "executionTime": 40,
        "durationWeeks": 2,
        "exercises": [
          {
            "exerciseId": 3,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 1,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Stability Progression",
        "description": "Build core stability through progressively challenging exercises",
        "weeklyFrequency": 4,
        "executionTime": 50,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 2,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 5,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              }
            ]
          }
        ]
      }
    ],
    "progressive": true
  },
  {
    "id": 24,
    "name": "Cardio Endurance",
    "description": "Focus on building cardiovascular endurance with aerobic movements ...",
    "duration": "8",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "balance"
    ],
    "phases": [
      {
        "name": "Aerobic Base",
        "description": "Build steady-state aerobic capacity",
        "weeklyFrequency": 3,
        "executionTime": 45,
        "durationWeeks": 2,
        "exercises": [
          {
            "exerciseId": 4,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 7,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Endurance Challenge",
        "description": "Extend duration and sustain cardiovascular effort",
        "weeklyFrequency": 4,
        "executionTime": 55,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 8,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 3,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      }
    ],
    "progressive": true
  },
  {
    "id": 25,
    "name": "Flexibility Training",
    "description": "Focus on improving flexibility and range of motion with stretching ...",
    "duration": "8",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "strength",
      "flexibility",
      "balance"
    ],
    "exercises": [
      {
        "exerciseId": 8,
        "sets": [
          {
            "setId": 1,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 2,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 3,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          }
        ]
      },
      {
        "exerciseId": 3,
        "sets": [
          {
            "setId": 1,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 2,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 3,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          }
        ]
      },
      {
        "exerciseId": 6,
        "sets": [
          {
            "setId": 1,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 2,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          },
          {
            "setId": 3,
            "repsMin": 8,
            "repsMax": 12,
            "restTime": 90
          }
        ]
      }
    ],
    "progressive": false
  },
  {
    "id": 26,
    "name": "HIIT Workout",
    "description": "Focus on high-intensity interval training for maximum calorie burn ...",
    "duration": "8",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "strength"
    ],
    "phases": [
      {
        "name": "Aerobic Base",
        "description": "Build aerobic capacity with moderate intensity intervals",
        "weeklyFrequency": 3,
        "executionTime": 30,
        "durationWeeks": 2,
        "exercises": [
          {
            "exerciseId": 4,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 8,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Interval Training",
        "description": "Progressive high-intensity intervals with shorter recovery periods",
        "weeklyFrequency": 4,
        "executionTime": 40,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 5,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              }
            ]
          },
          {
            "exerciseId": 9,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Peak HIIT",
        "description": "Maximum intensity intervals for maximum metabolic effect",
        "weeklyFrequency": 4,
        "executionTime": 35,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 10,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 11,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              }
            ]
          }
        ]
      }
    ],
    "progressive": true
  },
  {
    "id": 27,
    "name": "Functional Fitness",
    "description": "Focus on functional movements that improve daily activities ...",
    "duration": "8",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "strength",
      "flexibility",
      "balance"
    ],
    "phases": [
      {
        "name": "Movement Patterns",
        "description": "Learn fundamental movement patterns for daily activities",
        "weeklyFrequency": 3,
        "executionTime": 45,
        "durationWeeks": 2,
        "exercises": [
          {
            "exerciseId": 1,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 2,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 3,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Functional Strength",
        "description": "Build strength for real-world movement scenarios",
        "weeklyFrequency": 4,
        "executionTime": 50,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 4,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 5,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              }
            ]
          },
          {
            "exerciseId": 6,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Advanced Integration",
        "description": "Complex multi-plane movements and dynamic challenges",
        "weeklyFrequency": 4,
        "executionTime": 55,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 7,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 8,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 9,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      }
    ],
    "progressive": true
  },
  {
    "id": 28,
    "name": "Yoga & Balance",
    "description": "Focus on yoga poses and balance exercises for body control ...",
    "duration": "8",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "strength",
      "flexibility",
      "balance"
    ],
    "phases": [
      {
        "name": "Beginner Yoga",
        "description": "Learn basic yoga poses and proper alignment",
        "weeklyFrequency": 3,
        "executionTime": 45,
        "durationWeeks": 2,
        "exercises": [
          {
            "exerciseId": 3,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 8,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Balance & Strength",
        "description": "Build balance and strength through intermediate yoga",
        "weeklyFrequency": 4,
        "executionTime": 50,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 1,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 2,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      }
    ],
    "progressive": true
  },
  {
    "id": 29,
    "name": "Strength & Conditioning",
    "description": "Focus on overall strength and conditioning with mixed training ...",
    "duration": "8",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "strength",
      "flexibility",
      "balance"
    ],
    "phases": [
      {
        "name": "Strength Base",
        "description": "Build foundational strength with compound movements",
        "weeklyFrequency": 3,
        "executionTime": 50,
        "durationWeeks": 2,
        "exercises": [
          {
            "exerciseId": 1,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 2,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      },
      {
        "name": "Conditioning Circuit",
        "description": "Combine strength and cardio for full-body conditioning",
        "weeklyFrequency": 4,
        "executionTime": 55,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 5,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              }
            ]
          },
          {
            "exerciseId": 4,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      }
    ],
    "progressive": true
  },
  {
    "id": 30,
    "name": "Weight Loss Program",
    "description": "Focus on fat loss with combination of strength and cardio ...",
    "duration": "8",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "strength"
    ],
    "phases": [
      {
        "name": "Metabolic Activation",
        "description": "Build metabolism through strength and circuit training",
        "weeklyFrequency": 4,
        "executionTime": 45,
        "durationWeeks": 2,
        "exercises": [
          {
            "exerciseId": 1,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 5,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              }
            ]
          }
        ]
      },
      {
        "name": "Cardio Emphasis",
        "description": "Maximize calorie burn with high-intensity cardio",
        "weeklyFrequency": 4,
        "executionTime": 50,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 4,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 7,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      }
    ],
    "progressive": true
  },
  {
    "id": 31,
    "name": "Muscle Gain Plan",
    "description": "Focus on muscle hypertrophy with progressive overload training ...",
    "duration": "8",
    "date": "Mar 15, 2025",
    "exercisesType": [
      "cardio",
      "strength"
    ],
    "phases": [
      {
        "name": "Hypertrophy Foundation",
        "description": "Build muscle with optimal volume and tension",
        "weeklyFrequency": 4,
        "executionTime": 50,
        "durationWeeks": 2,
        "exercises": [
          {
            "exerciseId": 1,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 5,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90,
                "weight": 10
              }
            ]
          }
        ]
      },
      {
        "name": "Progressive Overload",
        "description": "Systematically increase volume and intensity for continued growth",
        "weeklyFrequency": 4,
        "executionTime": 60,
        "durationWeeks": 3,
        "exercises": [
          {
            "exerciseId": 2,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          },
          {
            "exerciseId": 6,
            "sets": [
              {
                "setId": 1,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 2,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              },
              {
                "setId": 3,
                "repsMin": 8,
                "repsMax": 12,
                "restTime": 90
              }
            ]
          }
        ]
      }
    ],
    "progressive": true
  }
];

exercises = [
  {
    "id": 1,
    "name": "Push-Up",
    "targetBodyPart": "chest",
    "equipment": "body weight",
    "description": "A push-up is a common calisthenics exercise beginning from the prone position. By raising and lowering the body using the arms, push-ups exercise the pectoral muscles, triceps, and anterior deltoids, with ancillary benefits to the rest of the deltoids, serratus anterior, coracobrachialis and the midsection as a whole.",
    "exerciseType": "strength"
  },
  {
    "id": 2,
    "name": "Squat",
    "targetBodyPart": "legs",
    "equipment": "body weight",
    "description": "A squat strengthens the quads, hamstrings, glutes, and core. It is a foundational lower-body movement used in many strength and conditioning programs.",
    "exerciseType": "strength"
  },
  {
    "id": 3,
    "name": "Plank",
    "targetBodyPart": "core",
    "equipment": "body weight",
    "description": "A plank is an isometric core exercise that builds abdominal and lower-back endurance. It supports posture and stability across the entire body.",
    "exerciseType": "balance"
  },
  {
    "id": 4,
    "name": "Jumping Jacks",
    "targetBodyPart": "full body",
    "equipment": "body weight",
    "description": "Jumping jacks are a cardio exercise that raises heart rate while engaging the legs, shoulders, and core. They are often used for warm-ups and conditioning.",
    "exerciseType": "cardio"
  },
  {
    "id": 5,
    "name": "Bicep Curl",
    "targetBodyPart": "arms",
    "equipment": "dumbbell",
    "description": "A bicep curl isolates the bicep muscles to build upper-arm strength and improve muscle definition. It is common in resistance and strength training routines.",
    "exerciseType": "strength"
  },
  {
    "id": 6,
    "name": "Lunge",
    "targetBodyPart": "legs",
    "equipment": "body weight",
    "description": "A lunge works the quads, hamstrings, and glutes while also improving balance and unilateral leg strength.",
    "exerciseType": "strength"
  },
  {
    "id": 7,
    "name": "Mountain Climbers",
    "targetBodyPart": "full body",
    "equipment": "body weight",
    "description": "Mountain climbers are a dynamic exercise that combines cardio with core stabilization and leg drive.",
    "exerciseType": "cardio"
  },
  {
    "id": 8,
    "name": "Standing Forward Fold",
    "targetBodyPart": "full body",
    "equipment": "body weight",
    "description": "A standing forward fold stretches the hamstrings, calves, and lower back, helping to improve flexibility and release tension.",
    "exerciseType": "flexibility"
  },
  {
    "id": 9,
    "name": "Burpee",
    "targetBodyPart": "full body",
    "equipment": "body weight",
    "description": "A burpee is a full-body exercise used in strength training and as an aerobic exercise. The basic movement is completed in four steps and known as a four-count burpee.",
    "exerciseType": "cardio"
  },
  {
    "id": 10,
    "name": "Shadow Boxing",
    "targetBodyPart": "arms",
    "equipment": "body weight",
    "description": "Shadow boxing is an exercise used in the training for combat sports. It is used mainly to prepare the muscles before an athletic activity.",
    "exerciseType": "cardio"
  },
  {
    "id": 11,
    "name": "Jump Rope",
    "targetBodyPart": "legs",
    "equipment": "jump rope",
    "description": "Jumping rope is a cardio exercise that helps develop cardiovascular endurance, agility, and coordination.",
    "exerciseType": "cardio"
  },
  {
    "id": 12,
    "name": "Speed Bag",
    "targetBodyPart": "arms",
    "equipment": "speed bag",
    "description": "Speed bag training improves hand-eye coordination, shoulder endurance, and hand speed.",
    "exerciseType": "cardio"
  },
  {
    "id": 13,
    "name": "Pull-Up",
    "targetBodyPart": "back",
    "equipment": "pull-up bar",
    "description": "A pull-up is an upper-body strength exercise where you lift your body using a bar.",
    "exerciseType": "strength"
  },
  {
    "id": 14,
    "name": "Heavy Bag Workout",
    "targetBodyPart": "full body",
    "equipment": "punching bag",
    "description": "Working out with a heavy bag builds power, aerobic conditioning, and punching technique.",
    "exerciseType": "strength"
  },
  {
    "id": 15,
    "name": "Sparring",
    "targetBodyPart": "full body",
    "equipment": "body weight",
    "description": "Sparring is a form of training common to many combat sports to practice technique and fighting strategies under controlled conditions.",
    "exerciseType": "balance"
  }
];

const clients = [
  "João Silva",
  "Maria Santos",
  "Pedro Costa",
  "Ana Pereira",
  "Carlos Rodrigues",
  "Inês Oliveira",
  "Rui Ferreira",
  "Beatriz Sousa"
];

export default trainings;
export { exercises, clients };
