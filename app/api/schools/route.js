import { NextResponse } from 'next/server';
import pool from '../../../lib/db';
import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

export async function POST(request) {
  try {
    const formData = await request.formData();
    const name = formData.get('name');
    const address = formData.get('address');
    const city = formData.get('city');
    const state = formData.get('state');
    const contact = formData.get('contact');
    const email_id = formData.get('email_id');
    const imageFile = formData.get('image');

    // Validate required fields
    if (!name || !address || !city || !state || !contact || !email_id) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email_id)) {
      return NextResponse.json({ error: 'Invalid email format' }, { status: 400 });
    }

    // Contact number validation
    const contactRegex = /^[0-9]{10}$/;
    if (!contactRegex.test(contact)) {
      return NextResponse.json({ error: 'Contact number must be 10 digits' }, { status: 400 });
    }

    let imagePath = null;

    // Handle image upload
    if (imageFile && imageFile.size > 0) {
      const uploadDir = path.join(process.cwd(), 'public', 'schoolImages');
      
      // Create directory if it doesn't exist
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const fileExtension = path.extname(imageFile.name);
      const fileName = `${uuidv4()}${fileExtension}`;
      const filePath = path.join(uploadDir, fileName);

      // Convert File to buffer and save
      const buffer = Buffer.from(await imageFile.arrayBuffer());
      fs.writeFileSync(filePath, buffer);

      imagePath = `/schoolImages/${fileName}`;
    } else {
      // If no image uploaded, set a default image path or null
      imagePath = "/default-school.png";
    }

    // Insert into database
    const connection = await pool.getConnection();
    const [result] = await connection.execute(
      `INSERT INTO schools (name, address, city, state, contact, image, email_id) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [name, address, city, state, contact, imagePath, email_id]
    );

    connection.release();

    return NextResponse.json({ 
      message: 'School added successfully', 
      id: result.insertId 
    }, { status: 201 });

  } catch (error) {
    console.error('Error adding school:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.execute(
      `SELECT id, name, address, city, state, contact, image, email_id, created_at 
       FROM schools ORDER BY created_at DESC`
    );
    connection.release();

    return NextResponse.json(rows);
  } catch (error) {
    console.error('Error fetching schools:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
