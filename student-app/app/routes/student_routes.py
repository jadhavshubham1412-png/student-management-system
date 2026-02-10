from flask import Blueprint, render_template, request, redirect, url_for, flash, jsonify
from app.models.student_model import StudentModel

student_bp = Blueprint('student', __name__)

@student_bp.route('/')
def index():
    """Display list of all students"""
    students = StudentModel.get_all_students()
    return render_template('student_list.html', students=students)

@student_bp.route('/add', methods=['GET', 'POST'])
def add_student():
    """Add a new student"""
    if request.method == 'POST':
        name = request.form.get('name')
        email = request.form.get('email')
        age = request.form.get('age')
        course = request.form.get('course')
        
        if name and email and age and course:
            StudentModel.create_student(name, email, int(age), course)
            flash('Student added successfully!', 'success')
            return redirect(url_for('student.index'))
        else:
            flash('All fields are required!', 'error')
    
    return render_template('add_student.html')

@student_bp.route('/view/<int:student_id>')
def view_student(student_id):
    """View student details"""
    student = StudentModel.get_student_by_id(student_id)
    if student:
        return render_template('view_student.html', student=student)
    else:
        flash('Student not found!', 'error')
        return redirect(url_for('student.index'))

@student_bp.route('/edit/<int:student_id>', methods=['GET', 'POST'])
def edit_student(student_id):
    """Edit student details"""
    if request.method == 'POST':
        name = request.form.get('name')
        email = request.form.get('email')
        age = request.form.get('age')
        course = request.form.get('course')
        
        if name and email and age and course:
            if StudentModel.update_student(student_id, name, email, int(age), course):
                flash('Student updated successfully!', 'success')
                return redirect(url_for('student.index'))
            else:
                flash('Failed to update student!', 'error')
        else:
            flash('All fields are required!', 'error')
    
    student = StudentModel.get_student_by_id(student_id)
    if student:
        return render_template('edit_student.html', student=student)
    else:
        flash('Student not found!', 'error')
        return redirect(url_for('student.index'))

@student_bp.route('/delete/<int:student_id>', methods=['POST'])
def delete_student(student_id):
    """Delete a student"""
    if StudentModel.delete_student(student_id):
        flash('Student deleted successfully!', 'success')
    else:
        flash('Failed to delete student!', 'error')
    
    return redirect(url_for('student.index'))

@student_bp.route('/api/students')
def api_students():
    """API endpoint to get all students as JSON"""
    students = StudentModel.get_all_students()
    return jsonify(students)
