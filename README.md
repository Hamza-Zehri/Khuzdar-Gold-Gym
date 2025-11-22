# Khuzdar Gold Gym Management System

![Khuzdar Gold Gym Banner](https://via.placeholder.com/1200x400/000000/FFD700?text=KHUZDAR+GOLD+GYM)

A professional, premium-designed web application for managing gym operations. This system features a secure Admin Dashboard for managing members, fees, and expenses, along with a dedicated **Biometric Kiosk Mode** for member attendance.

Built with **React**, **Vite**, and **Tailwind CSS**.

## 🚀 Features

### 🛡️ Admin Portal
- **Dashboard**: Real-time statistics on fees, expenses, and daily attendance.
- **Member Management**: Add, edit, and view members. Includes **Biometric Enrollment** simulation.
- **Fee Tracking**: Record monthly fees and track payment status (Paid/Unpaid).
- **Expense Manager**: Digital ledger for gym maintenance and operational costs.
- **Security**: Secure login system with Admin Profile and Password Change functionality.

### 👆 Biometric Kiosk Mode
- **Dedicated Interface**: A distraction-free, full-screen mode for attendance.
- **Smart Recognition**: Simulates biometric scanning by matching enrolled IDs.
- **Visual Feedback**: Premium animations for "Welcome" and "Access Denied" states.
- **Secure Exit**: Password-protected exit to prevent unauthorized access to the admin panel.

## 🛠️ Tech Stack
- **Frontend**: React.js + Vite
- **Styling**: Tailwind CSS + Custom CSS Variables (Dark & Gold Theme)
- **Icons**: Lucide React
- **State/DB**: React Context API + LocalStorage (No backend required)

## 📦 Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/khuzdar-gold-gym.git
    cd khuzdar-gold-gym
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Start the development server**
    ```bash
    npm run dev
    ```

4.  **Build for production**
    ```bash
    npm run build
    ```

## 🔑 Usage Guide

### Default Credentials
- **Username**: `admin`
- **Password**: `123`

### Getting Started
1.  Log in to the **Admin Dashboard**.
2.  Go to **Members** -> **Add Member**.
3.  Fill in member details and click **Start Enrollment** to generate a Biometric ID.
4.  Save the member.
5.  Click **Kiosk Mode** in the sidebar (bottom).
6.  Enter the Biometric ID to mark attendance.
7.  To exit Kiosk mode, click the **Exit** button (top-right) and enter your admin password.

## 🎨 Screenshots

| Dashboard | Biometric Kiosk |
|-----------|----------------|
| ![Dashboard](https://via.placeholder.com/600x400/141414/FFD700?text=Dashboard) | ![Kiosk](https://via.placeholder.com/600x400/000000/FFD700?text=Biometric+Kiosk) |

## 📄 License
This project is licensed under the MIT License.
