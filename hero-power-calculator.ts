// Hero Power Level Calculator
// This program asks the user for a hero's stats and calculates their power level

// Function to calculate power level using the formula: (strength * 2) + (speed * 3)
function calculatePowerLevel(strength: number, speed: number): number {
    return (strength * 2) + (speed * 3);
}

// Function to safely convert a string to a number
function safeParseNumber(input: string): number | null {
    // Try to convert the input to a number
    const number = parseFloat(input);
    
    // Check if the conversion was successful and the number is valid
    if (isNaN(number) || number < 0) {
        return null; // Return null if the input is invalid
    }
    
    return number; // Return the valid number
}

// Function to get hero information from the user
function getHeroInfo(): void {
    console.log("🦸‍♂️ Welcome to the Hero Power Level Calculator! 🦸‍♂️");
    console.log("==================================================");
    
    // Step 1: Ask for the hero's name
    const heroName = prompt("What is your hero's name?");
    
    // Check if the user provided a name
    if (!heroName || heroName.trim() === "") {
        console.log("❌ Error: Hero name is required!");
        return; // Exit the function if no name is provided
    }
    
    // Step 2: Ask for strength (1-10 scale)
    const strengthInput = prompt(`How strong is ${heroName}? (1-10 scale, where 10 is super strong)`);
    
    // Step 3: Convert strength input to a number and validate it
    const strength = safeParseNumber(strengthInput || "");
    
    // Check if strength is valid
    if (strength === null) {
        console.log("❌ Error: Please enter a valid number for strength (1-10)");
        return;
    }
    
    // Check if strength is within the 1-10 range
    if (strength < 1 || strength > 10) {
        console.log("❌ Error: Strength must be between 1 and 10");
        return;
    }
    
    // Step 4: Ask for speed (1-10 scale)
    const speedInput = prompt(`How fast is ${heroName}? (1-10 scale, where 10 is super fast)`);
    
    // Step 5: Convert speed input to a number and validate it
    const speed = safeParseNumber(speedInput || "");
    
    // Check if speed is valid
    if (speed === null) {
        console.log("❌ Error: Please enter a valid number for speed (1-10)");
        return;
    }
    
    // Check if speed is within the 1-10 range
    if (speed < 1 || speed > 10) {
        console.log("❌ Error: Speed must be between 1 and 10");
        return;
    }
    
    // Step 6: Calculate the power level
    const powerLevel = calculatePowerLevel(strength, speed);
    
    // Step 7: Display the results
    console.log("\n🎉 Hero Power Level Calculation Complete! 🎉");
    console.log("=============================================");
    console.log(`Hero Name: ${heroName}`);
    console.log(`Strength: ${strength}/10`);
    console.log(`Speed: ${speed}/10`);
    console.log(`Power Level: ${powerLevel}`);
    console.log(`Formula: (${strength} × 2) + (${speed} × 3) = ${powerLevel}`);
    
    // Add some fun commentary based on the power level
    if (powerLevel >= 40) {
        console.log("🌟 Wow! This hero is incredibly powerful!");
    } else if (powerLevel >= 30) {
        console.log("💪 This hero has great potential!");
    } else if (powerLevel >= 20) {
        console.log("👍 This hero is getting stronger!");
    } else {
        console.log("💪 Every hero starts somewhere - keep training!");
    }
}

// Function to run the program multiple times if the user wants
function runProgram(): void {
    let continueProgram = true;
    
    while (continueProgram) {
        // Get hero information and calculate power level
        getHeroInfo();
        
        // Ask if the user wants to calculate another hero's power level
        const continueInput = prompt("\nWould you like to calculate another hero's power level? (yes/no)");
        
        // Check user's response
        if (continueInput && continueInput.toLowerCase().includes('yes')) {
            console.log("\n🔄 Starting over...\n");
            continueProgram = true;
        } else {
            console.log("\n👋 Thanks for using the Hero Power Level Calculator! Goodbye!");
            continueProgram = false;
        }
    }
}

// Start the program when the page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log("🚀 Hero Power Level Calculator is ready!");
    
    // Set up the calculator button
    const calculatorBtn = document.getElementById('startCalculator');
    if (calculatorBtn) {
        calculatorBtn.addEventListener('click', function() {
            runProgram();
        });
        console.log("✅ Calculator button connected successfully!");
    } else {
        console.error("❌ Could not find calculator button!");
    }
});

// Export functions for use in other files
export { calculatePowerLevel, safeParseNumber, getHeroInfo, runProgram };
