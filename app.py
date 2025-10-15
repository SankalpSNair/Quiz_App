from flask import Flask, render_template, request, redirect, url_for, session, flash
import random

app = Flask(__name__)
# app.secret_key = 'your-secret-key-here'  # Change this in production

# Quiz questions data
QUESTIONS = [
    {
        'id': 1,
        'question': 'Which programming language is known for its simplicity and readability?',
        'options': ['Java', 'Python', 'C++', 'Assembly'],
        'correct': 1
    },
    {
        'id': 2,
        'question': 'What does HTML stand for?',
        'options': ['HyperText Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlink and Text Markup Language'],
        'correct': 0
    },
    {
        'id': 3,
        'question': 'Which of the following is NOT a Python data type?',
        'options': ['List', 'Dictionary', 'Array', 'Tuple'],
        'correct': 2
    },
    {
        'id': 4,
        'question': 'Which HTTP method is used to retrieve data from a server?',
        'options': ['POST', 'PUT', 'GET', 'DELETE'],
        'correct': 2
    },
    {
        'id': 5,
        'question': 'Which CSS property is used to change the text color?',
        'options': ['text-color', 'color', 'font-color', 'text-style'],
        'correct': 1
    },
    {
        'id': 6,
        'question': 'What does API stand for in programming?',
        'options': ['Application Programming Interface', 'Advanced Programming Interface', 'Automated Programming Interface', 'Application Process Interface'],
        'correct': 0
    },
    {
        'id': 7,
        'question': 'Which data structure follows LIFO principle?',
        'options': ['Queue', 'Stack', 'Array', 'Linked List'],
        'correct': 1
    },
    {
        'id': 8,
        'question': 'Which of the following is a JavaScript framework?',
        'options': ['Django', 'React', 'Flask', 'Express'],
        'correct': 1
    },
    {
        'id': 9,
        'question': 'Which database language is used for querying data?',
        'options': ['HTML', 'CSS', 'SQL', 'JavaScript'],
        'correct': 2
    },
    {
        'id': 10,
        'question': 'Which programming paradigm does Python primarily follow?',
        'options': ['Functional', 'Object-Oriented', 'Procedural', 'All of the above'],
        'correct': 3
    },
    {
        'id': 11,
        'question': 'What is the time complexity of binary search?',
        'options': ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
        'correct': 1
    },
    {
        'id': 12,
        'question': 'Which keyword is used to define a function in Python?',
        'options': ['function', 'def', 'func', 'define'],
        'correct': 1
    },
    {
        'id': 13,
        'question': 'What does MVC stand for in web development?',
        'options': ['Model View Controller', 'Main View Controller', 'Model View Component', 'Multiple View Controller'],
        'correct': 0
    },
    {
        'id': 14,
        'question': 'Which of the following is a NoSQL database?',
        'options': ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite'],
        'correct': 2
    },
    {
        'id': 15,
        'question': 'What does Git primarily help with?',
        'options': ['Database management', 'Version control', 'Web hosting', 'Code compilation'],
        'correct': 1
    },
]

@app.route('/')
def home():
    """Homepage route"""
    session.clear()  # Clear any previous session data
    return render_template('home.html')

@app.route('/start_quiz')
def start_quiz():
    """Start the quiz and initialize session"""
    session['current_question'] = 0
    session['score'] = 0
    session['answers'] = []
    session['questions'] = random.sample(QUESTIONS, min(5, len(QUESTIONS)))  # Randomly select 5 questions
    return redirect(url_for('quiz'))

@app.route('/quiz')
def quiz():
    """Display current quiz question"""
    if 'current_question' not in session:
        flash('Please start the quiz first!', 'error')
        return redirect(url_for('home'))
    
    current_q = session['current_question']
    questions = session['questions']
    
    if current_q >= len(questions):
        return redirect(url_for('results'))
    
    question = questions[current_q]
    return render_template('quiz.html', question=question, question_num=current_q + 1, total_questions=len(questions))

@app.route('/submit_answer', methods=['POST'])
def submit_answer():
    """Process the submitted answer"""
    if 'current_question' not in session:
        flash('Please start the quiz first!', 'error')
        return redirect(url_for('home'))
    
    try:
        selected_option = int(request.form.get('answer'))
        current_q = session['current_question']
        questions = session['questions']
        
        if current_q >= len(questions):
            return redirect(url_for('results'))
        
        question = questions[current_q]
        
        # Validate the selected option
        if selected_option < 0 or selected_option >= len(question['options']):
            flash('Invalid answer selected. Please try again.', 'error')
            return redirect(url_for('quiz'))
        
        # Store the answer
        session['answers'].append({
            'question_id': question['id'],
            'selected': selected_option,
            'correct': question['correct'],
            'is_correct': selected_option == question['correct']
        })
        
        # Update score if correct
        if selected_option == question['correct']:
            session['score'] += 1
        
        # Move to next question
        session['current_question'] += 1
        
        return redirect(url_for('quiz'))
        
    except (ValueError, TypeError):
        flash('Please select an answer before submitting.', 'error')
        return redirect(url_for('quiz'))

@app.route('/results')
def results():
    """Display quiz results"""
    if 'current_question' not in session:
        flash('Please start the quiz first!', 'error')
        return redirect(url_for('home'))
    
    questions = session['questions']
    answers = session['answers']
    score = session['score']
    total_questions = len(questions)
    
    # Calculate percentage
    percentage = (score / total_questions) * 100 if total_questions > 0 else 0
    
    # Determine grade
    if percentage >= 90:
        grade = 'A+'
        message = 'Excellent! Outstanding performance!'
    elif percentage >= 80:
        grade = 'A'
        message = 'Great job! Well done!'
    elif percentage >= 70:
        grade = 'B'
        message = 'Good work! Keep it up!'
    elif percentage >= 60:
        grade = 'C'
        message = 'Not bad, but there\'s room for improvement.'
    else:
        grade = 'F'
        message = 'Don\'t give up! Practice makes perfect.'
    
    return render_template('results.html', 
                         score=score, 
                         total_questions=total_questions, 
                         percentage=percentage,
                         grade=grade,
                         message=message,
                         questions=questions,
                         answers=answers)

@app.route('/restart')
def restart():
    """Restart the quiz"""
    return redirect(url_for('start_quiz'))

@app.route('/show_answers')
def show_answers():
    """Show detailed answers"""
    if 'current_question' not in session:
        flash('Please start the quiz first!', 'error')
        return redirect(url_for('home'))
    
    questions = session['questions']
    answers = session['answers']
    
    return render_template('answers.html', questions=questions, answers=answers)

@app.errorhandler(404)
def not_found(error):
    """Handle 404 errors"""
    return render_template('error.html', error_code=404, error_message="Page not found"), 404

@app.errorhandler(500)
def internal_error(error):
    """Handle 500 errors"""
    return render_template('error.html', error_code=500, error_message="Internal server error"), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
