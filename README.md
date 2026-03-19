# Inventario Simetrik

A production-ready device inventory management system built with Next.js, Prisma, and PostgreSQL.

## Features
- **CRUD Operations**: Create, Read, Update, and Delete endpoints.
- **Unified Logic**: Frontend and Backend in a single Next.js project.
- **Performance**: Dynamic filtering and sorting with proper DB indexing.
- **Enterprise Ready**: Schema-specific storage (`endpoint.inventory`) and JSONB for applications.

## Prerequisites
- Node.js 18+
- PostgreSQL Database

## Setup Instructions

1. **Clone/Copy the project files** into your directory.

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   - Create a `.env` file in the root directory.
   - Use the format from `.env.example`:
     ```
     DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=endpoint"
     ```

4. **Initialize Database**:
   - Option A (Prisma): Run `npx prisma db push` to create the schema and table automatically.
   - Option B (Manual): Run the provided `setup.sql` script in your PostgreSQL instance.

5. **Generate Prisma Client**:
   ```bash
   npx prisma generate
   ```

6. **Run the Development Server**:
   ```bash
   npm run dev
   ```

7. **Access the application**:
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Technologies Used
- **Framework**: Next.js 14 (App Router)
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Styling**: TailwindCSS
- **Icons**: Lucide React
- **Language**: TypeScript
