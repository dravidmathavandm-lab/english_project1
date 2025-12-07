// Story content
const stories = {
    'the-lost-key': {
        title: 'The Lost Key',
        content: `
            <h2 class="story-title">The Lost Key</h2>
            <div class="story-body">
                <p>Once upon a time, a young girl named Emma found a mysterious old key in her grandmother's attic. It was covered in dust and rust, yet something about it felt special. She cleaned it carefully and wondered what door it might open.</p>
                <p>"Grandmother, what is this key for?" Emma asked, showing her the golden treasure.</p>
                <p>Her grandmother smiled softly. "That, my dear, is the key to our family's greatest secret. It opens a box that contains memories from generations of our family. But you must find the box first."</p>
                <p>Emma's eyes widened with excitement. She spent the entire afternoon searching through the attic, moving boxes and old furniture aside. Behind a dusty painting, she finally found a small wooden box with an ornate lock.</p>
                <p>With trembling hands, she inserted the key. It turned smoothly, and the lid creaked open. Inside were letters, photographs, and journals spanning more than a century. Each page told a story of love, adventure, and perseverance.</p>
                <p>Emma realized that the key was more than just metal and gold. It was a symbol of connection between the past and the present, a bridge linking her to the people she never got to meet but whose blood flowed through her veins.</p>
                <p>From that day on, Emma treasured the key not for what it opened, but for what it taught her about her family and herself.</p>
            </div>
        `
    },
    'coffee-dreams': {
        title: 'Coffee and Dreams',
        content: `
            <h2 class="story-title">Coffee and Dreams</h2>
            <div class="story-body">
                <p>Sarah sat at her favorite coffee shop every morning, watching people pass by and creating stories in her mind. She was a dreamer, always imagining the lives of strangers.</p>
                <p>There was the businessman in the expensive suit who always checked his watch nervously. Was he late for something important? Or was he running away from someone?</p>
                <p>There was the elderly woman with the red hat who came in at precisely 10 AM every day. She ordered the same cappuccino and sat by the window, staring out at the street as if waiting for someone.</p>
                <p>And then there was the young artist with the worn leather backpack who sketched constantly. Sarah wondered if he was drawing the world as it was or as he imagined it could be.</p>
                <p>One morning, the businessman dropped his folder. Papers scattered everywhere. Sarah helped him pick them up, and their eyes met for a moment. She smiled.</p>
                <p>"Thank you," he said, looking directly at her. "You know, I always see you here. You always look so peaceful, like you're somewhere else entirely."</p>
                <p>Sarah laughed. "I suppose I am. I'm always somewhere else in my mind."</p>
                <p>"That's beautiful," he said. "I wish I could do that. I'm too caught up in reality."</p>
                <p>As he left, Sarah realized something profound. While she had been creating stories about others, perhaps they had been wondering about her too. We are all mysteries to each other, all authors writing stories in the margins of one another's lives.</p>
                <p>From that day on, Sarah's coffee tasted even better, knowing that her simple act of sitting and dreaming was itself a story worth telling.</p>
            </div>
        `
    },
    'bridge-tomorrow': {
        title: 'The Bridge Over Tomorrow',
        content: `
            <h2 class="story-title">The Bridge Over Tomorrow</h2>
            <div class="story-body">
                <p>In a small village nestled between two mountains, there stood an ancient stone bridge. It had connected the village to the outside world for more than three hundred years.</p>
                <p>Legend said that the bridge was more than just stone and mortar. It was a passage between what was and what could be, between memory and possibility.</p>
                <p>An old man named Thomas had walked across this bridge every day for sixty years. He had crossed it as a young boy, as a teenager escaping his first heartbreak, as a man returning from the war, and as an elder reflecting on his life.</p>
                <p>One autumn afternoon, Thomas walked slowly across the bridge, his cane tapping rhythmically on the ancient stones. A young girl stopped him. She seemed lost.</p>
                <p>"Are you leaving the village?" she asked.</p>
                <p>"No," Thomas replied. "I'm coming home."</p>
                <p>"But you're going that way," she pointed toward the village.</p>
                <p>Thomas smiled. "Sometimes home is where you've been, not where you're going. This bridge reminds me of that. Every time I cross it, I carry my past with me while looking toward my future."</p>
                <p>The girl thought about this. "So the bridge connects more than just two sides of a valley?"</p>
                <p>"Yes," Thomas said. "It connects who we were with who we are becoming. That's true for every bridge we cross in life."</p>
                <p>As the sun set over the mountains, casting long shadows on the ancient stones, Thomas continued his journey. The bridge, eternal and patient, waited for the next traveler with their own story to tell.</p>
            </div>
        `
    },
    'whispers-wind': {
        title: 'Whispers in the Wind',
        content: `
            <h2 class="story-title">Whispers in the Wind</h2>
            <div class="story-body">
                <p>The old lighthouse keeper, Marcus, heard voices in the wind. Not voices from the living world, but echoes of stories long forgotten, memories of sailors who had come and gone.</p>
                <p>Every night, as the wind howled around the lighthouse, Marcus would listen carefully. Each gust seemed to carry a different tale—stories of adventure, of loss, of hope, and of despair.</p>
                <p>There was the young sailor who had sailed away to find his fortune and never returned. There was the woman who stood on the shore, waiting for a ship that would never come. There was the pirate who had hidden his greatest treasure and lost the map.</p>
                <p>Marcus had kept the lighthouse beam burning for forty years, guiding ships safely past the rocks. But he realized that his true purpose was not just to prevent shipwrecks—it was to keep alive the memories of all those who had depended on his light.</p>
                <p>On his last night before retirement, Marcus climbed to the top of the lighthouse one final time. The wind was particularly strong that evening, and the whispers seemed more urgent than ever.</p>
                <p>"Goodbye," Marcus whispered back. "I will carry your stories forward."</p>
                <p>As he descended the stairs for the last time, he knew that the young keeper who would take his place would also learn to listen. The whispers would continue, passed from one keeper to the next, an endless chain of memory and meaning.</p>
                <p>The lighthouse would keep burning, not just as a guide for ships, but as a beacon for all the stories that make us human.</p>
            </div>
        `
    }
};

// Read story function
function readStory(storyKey) {
    const story = stories[storyKey];
    if (story) {
        document.getElementById('storyContent').innerHTML = story.content;
        document.getElementById('storyModal').style.display = 'block';
    }
}

// Close story modal
function closeStory() {
    document.getElementById('storyModal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('storyModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// CTA Button scroll to first section
document.querySelector('.cta-button').addEventListener('click', function() {
    document.getElementById('stories').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
});

// Add animation on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
});

// Observe all cards
document.querySelectorAll('.card, .material-item, .vocab-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
});

// Interactive grammar lesson click handlers
document.querySelectorAll('.learn-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        alert('Grammar lesson will open in a detailed view. This is a demo version.');
    });
});

// Search functionality
const searchInput = document.getElementById('searchInput');
if (searchInput) {
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        
        // Search in stories
        document.querySelectorAll('.stories-grid .card').forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const preview = card.querySelector('.story-preview').textContent.toLowerCase();
            if (title.includes(searchTerm) || preview.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = searchTerm ? 'none' : 'block';
            }
        });
        
        // Search in grammar
        document.querySelectorAll('.grammar-grid .card').forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const content = card.textContent.toLowerCase();
            if (title.includes(searchTerm) || content.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = searchTerm ? 'none' : 'block';
            }
        });
    });
}

// Quiz System
const quizQuestions = [
    {
        question: "What is the past tense of 'go'?",
        options: ["Goed", "Went", "Gone", "Going"],
        correct: 1
    },
    {
        question: "Which word is a noun?",
        options: ["Quickly", "Beautiful", "Happiness", "Running"],
        correct: 2
    },
    {
        question: "Choose the correct sentence:",
        options: [
            "She don't like apples",
            "She doesn't likes apples",
            "She doesn't like apples",
            "She not like apples"
        ],
        correct: 2
    },
    {
        question: "What does 'break a leg' mean?",
        options: ["To injure yourself", "Good luck", "To dance", "To run fast"],
        correct: 1
    },
    {
        question: "Which is the correct article? '___ apple a day'",
        options: ["A", "An", "The", "No article"],
        correct: 1
    },
    {
        question: "What is a synonym for 'happy'?",
        options: ["Sad", "Angry", "Joyful", "Tired"],
        correct: 2
    },
    {
        question: "Identify the verb: 'The cat sleeps on the mat'",
        options: ["Cat", "Sleeps", "Mat", "The"],
        correct: 1
    },
    {
        question: "Which sentence uses correct punctuation?",
        options: [
            "Its a beautiful day",
            "It's a beautiful day",
            "Its' a beautiful day",
            "Its a beautiful day."
        ],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;
let quizStarted = false;

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    quizStarted = true;
    document.getElementById('startQuizBtn').style.display = 'none';
    document.getElementById('quizScore').textContent = '';
    showQuestion();
}

function showQuestion() {
    if (currentQuestion >= quizQuestions.length) {
        endQuiz();
        return;
    }
    
    const question = quizQuestions[currentQuestion];
    document.getElementById('quizQuestion').textContent = question.question;
    
    const optionsContainer = document.getElementById('quizOptions');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'quiz-option';
        optionDiv.textContent = option;
        optionDiv.onclick = () => selectAnswer(index);
        optionsContainer.appendChild(optionDiv);
    });
    
    document.getElementById('nextQuizBtn').style.display = 'none';
}

function selectAnswer(selectedIndex) {
    const question = quizQuestions[currentQuestion];
    const options = document.querySelectorAll('.quiz-option');
    
    options.forEach((option, index) => {
        option.classList.add('disabled');
        if (index === question.correct) {
            option.classList.add('correct');
        }
        if (index === selectedIndex && index !== question.correct) {
            option.classList.add('wrong');
        }
    });
    
    if (selectedIndex === question.correct) {
        score++;
    }
    
    document.getElementById('nextQuizBtn').style.display = 'inline-block';
}

function nextQuestion() {
    currentQuestion++;
    showQuestion();
}

function endQuiz() {
    const percentage = Math.round((score / quizQuestions.length) * 100);
    let message = '';
    
    if (percentage >= 80) {
        message = '🎉 Excellent! You\'re an English master!';
    } else if (percentage >= 60) {
        message = '👏 Great job! Keep practicing!';
    } else if (percentage >= 40) {
        message = '📚 Good effort! Review the lessons and try again.';
    } else {
        message = '💪 Keep learning! Practice makes perfect!';
    }
    
    document.getElementById('quizQuestion').textContent = 'Quiz Complete!';
    document.getElementById('quizOptions').innerHTML = '';
    document.getElementById('quizScore').innerHTML = `
        <p>Your Score: ${score} out of ${quizQuestions.length} (${percentage}%)</p>
        <p>${message}</p>
    `;
    document.getElementById('nextQuizBtn').style.display = 'none';
    document.getElementById('startQuizBtn').style.display = 'inline-block';
    document.getElementById('startQuizBtn').textContent = 'Try Again';
}

// Log page load
console.log('English Learning Hub loaded successfully!');
