import pymysql
from app.config import Config

class StudentModel:
    """Student database operations"""
    
    @staticmethod
    def get_connection():
        """Create and return a database connection"""
        return pymysql.connect(
            host=Config.MYSQL_HOST,
            user=Config.MYSQL_USER,
            password=Config.MYSQL_PASSWORD,
            database=Config.MYSQL_DB,
            port=Config.MYSQL_PORT,
            cursorclass=pymysql.cursors.DictCursor
        )
    
    @staticmethod
    def get_all_students():
        """Retrieve all students from database"""
        connection = StudentModel.get_connection()
        try:
            with connection.cursor() as cursor:
                cursor.execute("""
                    SELECT id, name, email, age, course, enrollment_date 
                    FROM students 
                    ORDER BY id DESC
                """)
                return cursor.fetchall()
        finally:
            connection.close()
    
    @staticmethod
    def get_student_by_id(student_id):
        """Retrieve a single student by ID"""
        connection = StudentModel.get_connection()
        try:
            with connection.cursor() as cursor:
                cursor.execute("""
                    SELECT id, name, email, age, course, enrollment_date 
                    FROM students 
                    WHERE id = %s
                """, (student_id,))
                return cursor.fetchone()
        finally:
            connection.close()
    
    @staticmethod
    def create_student(name, email, age, course):
        """Create a new student record"""
        connection = StudentModel.get_connection()
        try:
            with connection.cursor() as cursor:
                cursor.execute("""
                    INSERT INTO students (name, email, age, course) 
                    VALUES (%s, %s, %s, %s)
                """, (name, email, age, course))
                connection.commit()
                return cursor.lastrowid
        finally:
            connection.close()
    
    @staticmethod
    def update_student(student_id, name, email, age, course):
        """Update an existing student record"""
        connection = StudentModel.get_connection()
        try:
            with connection.cursor() as cursor:
                cursor.execute("""
                    UPDATE students 
                    SET name = %s, email = %s, age = %s, course = %s 
                    WHERE id = %s
                """, (name, email, age, course, student_id))
                connection.commit()
                return cursor.rowcount > 0
        finally:
            connection.close()
    
    @staticmethod
    def delete_student(student_id):
        """Delete a student record"""
        connection = StudentModel.get_connection()
        try:
            with connection.cursor() as cursor:
                cursor.execute("DELETE FROM students WHERE id = %s", (student_id,))
                connection.commit()
                return cursor.rowcount > 0
        finally:
            connection.close()
