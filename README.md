# School Management System

A modern web application built with Next.js and MySQL for managing school data. The application features a responsive design that works on both desktop and mobile devices.

## Features

- **Add Schools**: Form with validation to add new schools with images
- **View Schools**: E-commerce style display of all schools
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Image Upload**: Store school images in a dedicated folder
- **Form Validation**: Comprehensive validation for all input fields
- **MySQL Integration**: Robust database management

## Prerequisites

- Node.js (v18 or higher)
- MySQL Server
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd school-management-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up MySQL Database**
   - Make sure MySQL server is running
   - Update the database configuration in `lib/db.js`:
     ```javascript
     const pool = mysql.createPool({
       host: 'localhost',
       user: 'root',          // Your MySQL username
       password: 'password',  // Your MySQL password
       database: 'school_management',
       // ... other options
     });
     ```

4. **Initialize the database**
   - The application will automatically create the database and table structure on first run

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
school-management-app/
├── app/
│   ├── addSchool/
│   │   └── page.jsx          # Add school form component
│   ├── showSchools/
│   │   └── page.jsx          # Display schools component
│   ├── api/
│   │   └── schools/
│   │       └── route.js      # API routes for schools
│   ├── globals.css           # Global styles
│   ├── layout.js             # Root layout component
│   └── page.js               # Home page
├── lib/
│   ├── db.js                 # Database connection
│   └── init-db.js           # Database initialization
├── public/
│   └── schoolImages/         # School images storage
├── package.json
├── next.config.js
├── tailwind.config.js
└── README.md
```

## Database Schema

The application uses a MySQL table with the following structure:

```sql
CREATE TABLE schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  contact VARCHAR(15) NOT NULL,
  image TEXT,
  email_id VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## API Endpoints

- `GET /api/schools` - Fetch all schools
- `POST /api/schools` - Add a new school

## Form Validation

The add school form includes the following validations:
- All fields are required
- Email format validation
- Contact number must be 10 digits
- Image upload support (optional)

## Responsive Design

The application uses Tailwind CSS for responsive design:
- Mobile-first approach
- Grid layouts that adapt to screen size
- Touch-friendly interface elements

## Technologies Used

- **Frontend**: Next.js 14, React 18, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MySQL with mysql2 driver
- **Form Handling**: React Hook Form
- **Image Processing**: Multer, Sharp
- **Validation**: Built-in form validation with regex patterns

## Usage

1. **Adding a School**
   - Navigate to the "Add School" page
   - Fill in all required fields
   - Upload an optional school image
   - Submit the form

2. **Viewing Schools**
   - Navigate to the "View Schools" page
   - Browse through all schools in a grid layout
   - Each card shows school name, address, city, and image

## Development

To run in development mode:
```bash
npm run dev
```

To build for production:
```bash
npm run build
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.
