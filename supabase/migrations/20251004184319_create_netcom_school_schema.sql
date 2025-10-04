/*
  # NetCom School Database Schema

  1. New Tables
    - `courses`
      - `id` (uuid, primary key)
      - `title` (text, course title)
      - `description` (text, course description)
      - `category` (text, either 'cybersecurity' or 'software-development')
      - `level` (text, beginner/intermediate/advanced)
      - `duration` (text, course duration)
      - `instructor` (text, instructor name)
      - `image_url` (text, course image)
      - `price` (numeric, course price)
      - `created_at` (timestamptz)
    
    - `blog_posts`
      - `id` (uuid, primary key)
      - `title` (text, blog post title)
      - `content` (text, blog post content)
      - `excerpt` (text, short description)
      - `author` (text, author name)
      - `category` (text, post category)
      - `image_url` (text, featured image)
      - `published_at` (timestamptz)
      - `created_at` (timestamptz)
    
    - `enrollments`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `course_id` (uuid, references courses)
      - `enrolled_at` (timestamptz)
      - `progress` (integer, 0-100)

  2. Security
    - Enable RLS on all tables
    - Courses and blog posts are publicly readable
    - Only authenticated users can enroll in courses
    - Users can only view and update their own enrollments
*/

-- Create courses table
CREATE TABLE IF NOT EXISTS courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL CHECK (category IN ('cybersecurity', 'software-development')),
  level text NOT NULL CHECK (level IN ('beginner', 'intermediate', 'advanced')),
  duration text NOT NULL,
  instructor text NOT NULL,
  image_url text DEFAULT '',
  price numeric(10, 2) DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create blog_posts table
CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL,
  excerpt text NOT NULL,
  author text NOT NULL,
  category text NOT NULL,
  image_url text DEFAULT '',
  published_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- Create enrollments table
CREATE TABLE IF NOT EXISTS enrollments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  course_id uuid REFERENCES courses(id) ON DELETE CASCADE NOT NULL,
  enrolled_at timestamptz DEFAULT now(),
  progress integer DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  UNIQUE(user_id, course_id)
);

-- Enable RLS
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;

-- Courses policies (public read)
CREATE POLICY "Anyone can view courses"
  ON courses FOR SELECT
  USING (true);

-- Blog posts policies (public read)
CREATE POLICY "Anyone can view blog posts"
  ON blog_posts FOR SELECT
  USING (true);

-- Enrollments policies
CREATE POLICY "Users can view own enrollments"
  ON enrollments FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own enrollments"
  ON enrollments FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own enrollments"
  ON enrollments FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Insert sample courses
INSERT INTO courses (title, description, category, level, duration, instructor, price, image_url)
VALUES
  (
    'Ethical Hacking Fundamentals',
    'Learn the basics of ethical hacking, penetration testing, and cybersecurity defense mechanisms. Master tools like Nmap, Metasploit, and Wireshark.',
    'cybersecurity',
    'beginner',
    '8 weeks',
    'Dr. Sarah Mitchell',
    299.99,
    'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=800'
  ),
  (
    'Advanced Network Security',
    'Deep dive into network security protocols, firewall configuration, intrusion detection systems, and security architecture design.',
    'cybersecurity',
    'advanced',
    '12 weeks',
    'Prof. James Chen',
    499.99,
    'https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg?auto=compress&cs=tinysrgb&w=800'
  ),
  (
    'Full Stack Web Development',
    'Master modern web development with React, Node.js, databases, and deployment. Build real-world applications from scratch.',
    'software-development',
    'intermediate',
    '16 weeks',
    'Maria Rodriguez',
    399.99,
    'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800'
  ),
  (
    'Cryptography and Secure Communications',
    'Understand encryption algorithms, digital signatures, PKI, and secure communication protocols. Implement cryptographic solutions.',
    'cybersecurity',
    'intermediate',
    '10 weeks',
    'Dr. Alexander Kane',
    349.99,
    'https://images.pexels.com/photos/5380664/pexels-photo-5380664.jpeg?auto=compress&cs=tinysrgb&w=800'
  ),
  (
    'Python Programming Masterclass',
    'From basics to advanced Python programming. Learn data structures, OOP, file handling, and build practical applications.',
    'software-development',
    'beginner',
    '10 weeks',
    'Lisa Thompson',
    249.99,
    'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800'
  ),
  (
    'Cloud Security Architecture',
    'Learn AWS, Azure, and GCP security best practices. Design secure cloud infrastructure and implement compliance frameworks.',
    'cybersecurity',
    'advanced',
    '14 weeks',
    'Michael Zhang',
    549.99,
    'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800'
  );

-- Insert sample blog posts
INSERT INTO blog_posts (title, content, excerpt, author, category, image_url)
VALUES
  (
    'The Future of Cybersecurity in 2025',
    'As we move into 2025, the cybersecurity landscape continues to evolve at an unprecedented pace. With the rise of AI-powered attacks, quantum computing threats, and increasingly sophisticated ransomware campaigns, organizations must adapt their security strategies. This article explores emerging trends including zero-trust architecture, AI-driven threat detection, and the growing importance of security automation. We''ll examine how machine learning is revolutionizing incident response and why human expertise remains irreplaceable in the security domain.',
    'Explore the emerging trends and technologies shaping cybersecurity in 2025, from AI-powered defenses to quantum-resistant encryption.',
    'Dr. Sarah Mitchell',
    'Cybersecurity',
    'https://images.pexels.com/photos/5380643/pexels-photo-5380643.jpeg?auto=compress&cs=tinysrgb&w=800'
  ),
  (
    'Getting Started with React Hooks',
    'React Hooks have transformed how we write React components, making functional components more powerful and intuitive. In this comprehensive guide, we''ll explore useState, useEffect, useContext, and custom hooks. Learn best practices for managing state, side effects, and component lifecycle in modern React applications. We''ll build practical examples including form handling, data fetching, and authentication flows. Whether you''re new to hooks or looking to deepen your understanding, this article provides actionable insights for building better React applications.',
    'A comprehensive guide to React Hooks, covering useState, useEffect, and custom hooks with practical examples.',
    'Maria Rodriguez',
    'Software Development',
    'https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?auto=compress&cs=tinysrgb&w=800'
  ),
  (
    'Understanding Zero Trust Security',
    'The traditional "castle-and-moat" security model is no longer sufficient in today''s distributed, cloud-first world. Zero Trust Security represents a paradigm shift: never trust, always verify. This article breaks down the core principles of Zero Trust, including continuous verification, least privilege access, and micro-segmentation. We''ll explore implementation strategies, common challenges, and real-world case studies from organizations that have successfully adopted Zero Trust frameworks. Learn how to protect your infrastructure in an era where perimeters have dissolved.',
    'Learn about Zero Trust Security principles and how to implement them in your organization for enhanced protection.',
    'Prof. James Chen',
    'Cybersecurity',
    'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800'
  ),
  (
    'Building Scalable APIs with Node.js',
    'APIs are the backbone of modern applications, and building them right is crucial for long-term success. This article covers essential patterns for creating scalable, maintainable APIs using Node.js and Express. We''ll discuss RESTful design principles, authentication strategies, rate limiting, caching, and error handling. Learn how to structure your API for growth, implement proper documentation with OpenAPI, and optimize performance through database indexing and query optimization. Includes code examples and best practices from production environments.',
    'Best practices for designing and building scalable, production-ready APIs using Node.js and Express.',
    'Lisa Thompson',
    'Software Development',
    'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800'
  );