import { useEffect, useState } from 'react';
import { Clock, Users, TrendingUp, CheckCircle, AlertCircle } from 'lucide-react';
import { supabase, Course } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface CoursesPageProps {
  onAuthClick: () => void;
}

export default function CoursesPage({ onAuthClick }: CoursesPageProps) {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'cybersecurity' | 'software-development'>('all');
  const [enrolledCourses, setEnrolledCourses] = useState<Set<string>>(new Set());
  const [enrollingId, setEnrollingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const { user } = useAuth();

  useEffect(() => {
    fetchCourses();
    if (user) {
      fetchEnrollments();
    }
  }, [user]);

  const fetchCourses = async () => {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: false });

    if (data) {
      setCourses(data);
    }
    setLoading(false);
  };

  const fetchEnrollments = async () => {
    if (!user) return;

    const { data } = await supabase
      .from('enrollments')
      .select('course_id')
      .eq('user_id', user.id);

    if (data) {
      setEnrolledCourses(new Set(data.map((e) => e.course_id)));
    }
  };

  const handleEnroll = async (courseId: string) => {
    if (!user) {
      onAuthClick();
      return;
    }

    setEnrollingId(courseId);
    const { error } = await supabase
      .from('enrollments')
      .insert({ user_id: user.id, course_id: courseId, progress: 0 });

    if (error) {
      setMessage({ type: 'error', text: 'Failed to enroll. You may already be enrolled.' });
    } else {
      setEnrolledCourses(new Set([...enrolledCourses, courseId]));
      setMessage({ type: 'success', text: 'Successfully enrolled in course!' });
      setTimeout(() => setMessage(null), 3000);
    }
    setEnrollingId(null);
  };

  const filteredCourses = courses.filter((course) =>
    filter === 'all' ? true : course.category === filter
  );

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'bg-green-100 text-green-800';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Courses</h1>
          <p className="text-xl text-gray-300">
            Choose from our comprehensive catalog of cybersecurity and software development courses
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {message && (
          <div
            className={`mb-6 p-4 rounded-lg flex items-center space-x-2 ${
              message.type === 'success'
                ? 'bg-green-50 border border-green-200'
                : 'bg-red-50 border border-red-200'
            }`}
          >
            {message.type === 'success' ? (
              <CheckCircle className="h-5 w-5 text-green-600" />
            ) : (
              <AlertCircle className="h-5 w-5 text-red-600" />
            )}
            <p
              className={`text-sm ${
                message.type === 'success' ? 'text-green-800' : 'text-red-800'
              }`}
            >
              {message.text}
            </p>
          </div>
        )}

        <div className="flex flex-wrap gap-3 mb-8">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-full font-medium transition-colors ${
              filter === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
            }`}
          >
            All Courses
          </button>
          <button
            onClick={() => setFilter('cybersecurity')}
            className={`px-6 py-2 rounded-full font-medium transition-colors ${
              filter === 'cybersecurity'
                ? 'bg-cyan-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
            }`}
          >
            Cybersecurity
          </button>
          <button
            onClick={() => setFilter('software-development')}
            className={`px-6 py-2 rounded-full font-medium transition-colors ${
              filter === 'software-development'
                ? 'bg-green-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
            }`}
          >
            Software Development
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600"></div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
              >
                <img
                  src={course.image_url}
                  alt={course.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${getLevelColor(
                        course.level
                      )}`}
                    >
                      {course.level.charAt(0).toUpperCase() + course.level.slice(1)}
                    </span>
                    <span className="text-2xl font-bold text-cyan-600">
                      ${course.price}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{course.description}</p>
                  <div className="flex items-center text-sm text-gray-500 mb-4 space-x-4">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {course.duration}
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      {course.instructor}
                    </div>
                  </div>
                  {enrolledCourses.has(course.id) ? (
                    <button
                      disabled
                      className="w-full bg-green-100 text-green-800 py-3 rounded-lg font-semibold flex items-center justify-center space-x-2"
                    >
                      <CheckCircle className="h-5 w-5" />
                      <span>Enrolled</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => handleEnroll(course.id)}
                      disabled={enrollingId === course.id}
                      className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-3 rounded-lg font-semibold transition-colors disabled:opacity-50"
                    >
                      {enrollingId === course.id ? 'Enrolling...' : 'Enroll Now'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
