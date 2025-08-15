// Define the Hero interface - this describes what properties a hero should have
interface Hero {
    name: string;        // The hero's name
    power: string;       // Their main superpower
    bio: string;         // A short description of the hero
    bioEnd: string;      // The ending part of the bio
    imageUrl: string;    // URL to the hero's image (we'll use emoji for now)
    strength: number;    // Strength stat (1-10)
    speed: number;       // Speed stat (1-10)
}

// Function to create a new hero (useful for adding more heroes later)
function createHero(name: string, power: string, bio: string, bioEnd: string, imageUrl: string, strength: number, speed: number): Hero {
    return {
        name: name,
        power: power,
        bio: bio,
        bioEnd: bioEnd,
        imageUrl: imageUrl,
        strength: strength,
        speed: speed
    };
}

// Create a default hero object
const defaultHero: Hero = createHero(
    "Super Hero",
    "⚡ Amazing Superpower ⚡",
    "This amazing superhero saves the day with incredible courage and kindness! Always ready to help others and make the world a better place.",
    "A true hero that everyone can count on! 🌟",
    "🦸‍♂️",
    8,  // Strength: 8/10
    9   // Speed: 9/10
);

// Function to calculate a hero's power level based on strength and speed
function calculatePowerLevel(strength: number, speed: number): number {
    // Power level formula: (strength * 2) + (speed * 3)
    const powerLevel = (strength * 2) + (speed * 3);
    return powerLevel;
}

// Function to populate the HTML with hero data
function populateHeroCard(hero: Hero): void {
    // Get references to the HTML elements we want to update
    const heroEmojiElement = document.querySelector('#hero-emoji') as HTMLElement;
    const heroNameElement = document.querySelector('#hero-name') as HTMLElement;
    const superpowerElement = document.querySelector('#superpower') as HTMLElement;
    const strengthValueElement = document.querySelector('#strength-value') as HTMLElement;
    const speedValueElement = document.querySelector('#speed-value') as HTMLElement;
    const powerLevelElement = document.querySelector('#power-level') as HTMLElement;
    const heroBioElement = document.querySelector('#hero-bio') as HTMLElement;
    const heroBioEndElement = document.querySelector('#hero-bio-end') as HTMLElement;

    // Check if all elements were found before updating them
    if (heroEmojiElement && heroNameElement && superpowerElement && strengthValueElement && 
        speedValueElement && powerLevelElement && heroBioElement && heroBioEndElement) {
        
        // Update the hero's emoji
        heroEmojiElement.textContent = hero.imageUrl;
        
        // Update the hero's name
        heroNameElement.textContent = hero.name;
        
        // Update the superpower
        superpowerElement.textContent = hero.power;
        
        // Update the stats
        strengthValueElement.textContent = hero.strength.toString();
        speedValueElement.textContent = hero.speed.toString();
        
        // Calculate and update the power level
        const powerLevel = calculatePowerLevel(hero.strength, hero.speed);
        powerLevelElement.textContent = `🔥 Power Level ${powerLevel}`;
        
        // Update the bio
        heroBioElement.textContent = hero.bio;
        heroBioEndElement.textContent = hero.bioEnd;
        
        console.log('Hero card updated successfully!');
    } else {
        console.error('Could not find all required HTML elements');
    }
}

// Wait for the HTML page to fully load before running our code
document.addEventListener('DOMContentLoaded', function() {
    console.log('Page loaded! Populating hero card...');
    
    // Populate the card with the default hero's data
    populateHeroCard(defaultHero);
    
    console.log('Hero card population complete!');
    
    // Display the default hero's power level calculation
    console.log('🦸‍♂️ Default Hero Power Level Calculation:');
    console.log(`Strength: ${defaultHero.strength}/10`);
    console.log(`Speed: ${defaultHero.speed}/10`);
    console.log(`Power Level: ${calculatePowerLevel(defaultHero.strength, defaultHero.speed)}`);
    console.log(`Formula: (${defaultHero.strength} × 2) + (${defaultHero.speed} × 3) = ${calculatePowerLevel(defaultHero.strength, defaultHero.speed)}`);
});

// Export the interface and functions so they can be used in other files
export { Hero, createHero, populateHeroCard, calculatePowerLevel, defaultHero };
