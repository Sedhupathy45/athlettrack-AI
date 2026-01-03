// Mock AI logic to generate plans
export const generateTrainingPlan = async (userProfile) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const { sport, goal } = userProfile;

    // Simple rule-based "AI"
    let plan = {
        title: `${sport} Specific - ${goal} Plan`,
        description: `A customized 4-week program to enhance your performance in ${sport} focusing on ${goal}.`,
        weeklySchedule: []
    };

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    // Logic branching
    if (sport === 'Cricket') {
        plan.weeklySchedule = [
            { day: 'Monday', focus: 'Agility & Speed', exercises: ['Ladder Drills', 'Shuttle Runs', 'Box Jumps'] },
            { day: 'Tuesday', focus: 'Net Practice', exercises: ['Batting Drills', 'Bowling Simulation', 'Target Practice'] },
            { day: 'Wednesday', focus: 'Strength', exercises: ['Squats', 'Deadlifts', 'Core Circuit'] },
            { day: 'Thursday', focus: 'Active Recovery', exercises: ['Yoga', 'Light Jogging', 'Stretching'] },
            { day: 'Friday', focus: 'Endurance', exercises: ['5k Run', 'Interval Sprints', 'Field Sprints'] },
            { day: 'Saturday', focus: 'Match Simulation', exercises: ['Full Game Practice', 'Strategy Session'] },
            { day: 'Sunday', focus: 'Rest', exercises: ['Rest & Hydration'] },
        ];
    } else if (sport === 'Football') {
        plan.weeklySchedule = [
            { day: 'Monday', focus: 'Ball Control', exercises: ['Dribbling Cones', 'Wall Passes', 'Juggling'] },
            { day: 'Tuesday', focus: 'Cardio', exercises: ['HIIT Sprints', 'Hill Runs'] },
            { day: 'Wednesday', focus: 'Strength', exercises: ['Leg Press', 'Lunges', 'Planks'] },
            { day: 'Thursday', focus: 'Tactical Awareness', exercises: ['Video Analysis', 'Positioning Drills'] },
            { day: 'Friday', focus: 'Match Scenarios', exercises: ['Small Sided Games', 'Set Pieces'] },
            { day: 'Saturday', focus: 'Full Match', exercises: ['90min Game'] },
            { day: 'Sunday', focus: 'Recovery', exercises: ['Ice Bath', 'Massage'] },
        ];
    } else {
        // Generic
        plan.weeklySchedule = days.map((day, i) => {
            if (day === 'Sunday') return { day, focus: 'Rest', exercises: ['Rest'] };
            return { day, focus: 'General Fitness', exercises: ['Cardio 30min', 'Strength Training'] };
        });
    }

    return plan;
};
