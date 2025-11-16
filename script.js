const quotes = [
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { text: "Life is what happens to you while you're busy making other plans.", author: "John Lennon" },
    { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
    { text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" },
    { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
    { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
    { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" },
    { text: "Don't let yesterday take up too much of today.", author: "Will Rogers" },
    { text: "You learn more from failure than from success. Don't let it stop you. Failure builds character.", author: "Unknown" },
    { text: "If you are working on something that you really care about, you don't have to be pushed. The vision pulls you.", author: "Steve Jobs" },
    { text: "People who are crazy enough to think they can change the world, are the ones who do.", author: "Rob Siltanen" },
    { text: "Failure will never overtake me if my determination to succeed is strong enough.", author: "Og Mandino" },
    { text: "Entrepreneurs are great at dealing with uncertainty and also very good at minimizing risk. That's the classic entrepreneur.", author: "Mohnish Pabrai" },
    { text: "We don't have to be smarter than the rest. We have to be more disciplined than the rest.", author: "Warren Buffett" },
    { text: "How wonderful it is that nobody need wait a single moment before starting to improve the world.", author: "Anne Frank" },
    { text: "Don't be afraid to give up the good to go for the great.", author: "John D. Rockefeller" },
    { text: "The only person you are destined to become is the person you decide to be.", author: "Ralph Waldo Emerson" },
    { text: "Go confidently in the direction of your dreams. Live the life you have imagined.", author: "Henry David Thoreau" },
    { text: "When I was 5 years old, my mother always told me that happiness was the key to life. When I went to school, they asked me what I wanted to be when I grew up. I wrote down 'happy'. They told me I didn't understand the assignment, and I told them they didn't understand life.", author: "John Lennon" },
    { text: "Fall seven times and stand up eight.", author: "Japanese Proverb" },
    { text: "Everything has beauty, but not everyone can see.", author: "Confucius" },
    { text: "How wonderful it is that nobody need wait a single moment before starting to improve the world.", author: "Anne Frank" },
    { text: "When I let go of what I am, I become what I might be.", author: "Lao Tzu" },
    { text: "Life is 10% what happens to you and 90% how you react to it.", author: "Charles R. Swindoll" },
    { text: "The most difficult thing is the decision to act, the rest is merely tenacity.", author: "Amelia Earhart" },
    { text: "Every strike brings me closer to the next home run.", author: "Babe Ruth" },
    { text: "Definiteness of purpose is the starting point of all achievement.", author: "W. Clement Stone" },
    { text: "We must balance conspicuous consumption with conscious capitalism.", author: "Kevin Kruse" },
    { text: "Life is not measured by the number of breaths we take, but by the moments that take our breath away.", author: "Maya Angelou" },
    { text: "Whatever you are, be a good one.", author: "Abraham Lincoln" },
    { text: "The two most important days in your life are the day you are born and the day you find out why.", author: "Mark Twain" },
    { text: "Your limitation—it's only your imagination.", author: "Unknown" },
    { text: "Push yourself, because no one else is going to do it for you.", author: "Unknown" },
    { text: "Great things never come from comfort zones.", author: "Unknown" },
    { text: "Dream it. Wish it. Do it.", author: "Unknown" },
    { text: "Success doesn't just find you. You have to go out and get it.", author: "Unknown" },
    { text: "The harder you work for something, the greater you'll feel when you achieve it.", author: "Unknown" },
    { text: "Dream bigger. Do bigger.", author: "Unknown" },
    { text: "Don't stop when you're tired. Stop when you're done.", author: "Unknown" },
    { text: "Wake up with determination. Go to bed with satisfaction.", author: "Unknown" },
    { text: "Do something today that your future self will thank you for.", author: "Sean Patrick Flanery" },
    { text: "Little things make big days.", author: "Unknown" },
    { text: "It's going to be hard, but hard does not mean impossible.", author: "Unknown" },
    { text: "Don't wait for opportunity. Create it.", author: "Unknown" },
    { text: "Sometimes we're tested not to show our weaknesses, but to discover our strengths.", author: "Unknown" },
    { text: "The key to success is to focus on goals, not obstacles.", author: "Unknown" },
    { text: "Dream it. Believe it. Build it.", author: "Unknown" },
    { text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.", author: "Ralph Waldo Emerson" },
    { text: "You are never too old to set another goal or to dream a new dream.", author: "C.S. Lewis" },
    { text: "Try to be a rainbow in someone else's cloud.", author: "Maya Angelou" },
    { text: "You do not find the happy life. You make it.", author: "Camilla Eyring Kimball" },
    { text: "Inspiration comes from within yourself. One has to be positive. When you're positive, good things happen.", author: "Deep Roy" },
    { text: "Sometimes you will never know the value of a moment until it becomes a memory.", author: "Dr. Seuss" },
    { text: "The most wasted of days is one without laughter.", author: "E.E. Cummings" },
    { text: "You must do the things you think you cannot do.", author: "Eleanor Roosevelt" },
    { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
    { text: "Everything you've ever wanted is on the other side of fear.", author: "George Addair" },
    { text: "Success is not how high you have climbed, but how you make a positive difference to the world.", author: "Roy T. Bennett" },
    { text: "What we think, we become.", author: "Buddha" },
    { text: "All our dreams can come true, if we have the courage to pursue them.", author: "Walt Disney" },
    { text: "Good things happen to those who hustle.", author: "Anais Nin" },
    { text: "Whatever you do, do it well.", author: "Walt Disney" },
    { text: "What we achieve inwardly will change outer reality.", author: "Plutarch" },
    { text: "An unexamined life is not worth living.", author: "Socrates" },
    { text: "Your attitude, not your aptitude, will determine your altitude.", author: "Zig Ziglar" },
    { text: "If you look at what you have in life, you'll always have more.", author: "Oprah Winfrey" },
    { text: "You can never cross the ocean until you have the courage to lose sight of the shore.", author: "Christopher Columbus" },
    { text: "I've learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel.", author: "Maya Angelou" },
    { text: "Either you run the day, or the day runs you.", author: "Jim Rohn" },
    { text: "Whether you think you can or you think you can't, you're right.", author: "Henry Ford" },
    { text: "The two most important days in your life are the day you are born and the day you find out why.", author: "Mark Twain" },
    { text: "Whatever you can do, or dream you can, begin it. Boldness has genius, power and magic in it.", author: "Johann Wolfgang von Goethe" },
    { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
    { text: "Your life does not get better by chance, it gets better by change.", author: "Jim Rohn" },
    { text: "You have been assigned this mountain to show others it can be moved.", author: "Mel Robbins" },
    { text: "The starting point of all achievement is desire.", author: "Napoleon Hill" },
    { text: "I can't change the direction of the wind, but I can adjust my sails to always reach my destination.", author: "Jimmy Dean" },
    { text: "No matter what you're going through, there's a light at the end of the tunnel.", author: "Demi Lovato" },
    { text: "It is our attitude at the beginning of a difficult task which, more than anything else, will affect its successful outcome.", author: "William James" },
    { text: "Life is 10% what happens to me and 90% of how I react to it.", author: "Charles Swindoll" },
    { text: "Optimism is a happiness magnet. If you stay positive, good things and good people will be drawn to you.", author: "Mary Lou Retton" },
    { text: "Don't let what you cannot do interfere with what you can do.", author: "John Wooden" },
    { text: "You can't build a reputation on what you are going to do.", author: "Henry Ford" },
    { text: "It's not whether you get knocked down; it's whether you get up.", author: "Vince Lombardi" },
    { text: "If you want to lift yourself up, lift up someone else.", author: "Booker T. Washington" },
    { text: "Champions keep playing until they get it right.", author: "Billie Jean King" },
    { text: "I am not a product of my circumstances. I am a product of my decisions.", author: "Stephen Covey" },
    { text: "When everything seems to be going against you, remember that the airplane takes off against the wind, not with it.", author: "Henry Ford" },
    { text: "It's not what happens to you, but how you react to it that matters.", author: "Epictetus" },
    { text: "Resentment is like drinking poison and waiting for your enemies to die.", author: "Nelson Mandela" },
    { text: "You have power over your mind - not outside events. Realize this, and you will find strength.", author: "Marcus Aurelius" },
    { text: "The most common way people give up their power is by thinking they don't have any.", author: "Alice Walker" },
    { text: "If you correct your mind, the rest of your life will fall into place.", author: "Lao Tzu" },
    { text: "You are imperfect, permanently and inevitably flawed. And you are beautiful.", author: "Amy Bloom" },
    { text: "The cave you fear to enter holds the treasure you seek.", author: "Joseph Campbell" },
    { text: "Just when the caterpillar thought the world was ending, he turned into a butterfly.", author: "Proverb" },
    { text: "You are braver than you believe, stronger than you seem, and smarter than you think.", author: "A.A. Milne" },
    { text: "Twenty years from now you will be more disappointed by the things that you didn't do than by the ones you did do.", author: "Mark Twain" },
    { text: "A person who never made a mistake never tried anything new.", author: "Albert Einstein" },
    { text: "The person who says it cannot be done should not interrupt the person who is doing it.", author: "Chinese Proverb" },
    { text: "There are no traffic jams along the extra mile.", author: "Roger Staubach" },
    { text: "It is never too late to be what you might have been.", author: "George Eliot" },
    { text: "You become what you believe.", author: "Oprah Winfrey" },
    { text: "I would rather die of passion than of boredom.", author: "Vincent van Gogh" },
    { text: "A truly rich man is one whose children run into his arms when his hands are empty.", author: "Unknown" },
    { text: "It is not what we have but what we enjoy that constitutes our abundance.", author: "Epicurus" },
    { text: "Change your thoughts and you change your world.", author: "Norman Vincent Peale" },
    { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" }
];

let currentQuoteIndex = 0;
let displayedQuotes = [];

const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');
const newQuoteBtn = document.getElementById('newQuoteBtn');

const currentQuoteSpan = document.getElementById('currentQuote');
const totalQuotesSpan = document.getElementById('totalQuotes');

// Initialize
totalQuotesSpan.textContent = quotes.length;
displayedQuotes.push(0);

// Display new quote with animation
function displayQuote(index) {
    const quote = quotes[index];

    // Add fade out effect
    quoteText.style.opacity = '0';
    quoteAuthor.style.opacity = '0';

    setTimeout(() => {
        quoteText.textContent = quote.text;
        quoteAuthor.textContent = `- ${quote.author}`;
        currentQuoteSpan.textContent = displayedQuotes.length;

        // Add fade in effect
        quoteText.style.opacity = '1';
        quoteAuthor.style.opacity = '1';
    }, 300);
}

// Get random quote that hasn't been displayed
function getRandomQuote() {
    if (displayedQuotes.length === quotes.length) {
        // All quotes displayed, reset
        displayedQuotes = [];
    }

    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * quotes.length);
    } while (displayedQuotes.includes(randomIndex));

    displayedQuotes.push(randomIndex);
    currentQuoteIndex = randomIndex;
    return randomIndex;
}

// Event listeners
newQuoteBtn.addEventListener('click', () => {
    const randomIndex = getRandomQuote();
    displayQuote(randomIndex);
});



// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        newQuoteBtn.click();
    }
});

// Auto-display new quote every 10 seconds (optional)
// setInterval(() => {
//     const randomIndex = getRandomQuote();
//     displayQuote(randomIndex);
// }, 10000);