Sales Analytics Dashboard
This is a React.js frontend application for a sales analytics dashboard. It's designed to visualize key sales metrics and trends by fetching data from a custom backend API. The dashboard provides a dynamic view of revenue, top-selling products, and top customers over a selectable date range.

Features
Key Metrics: Displays total revenue, total orders, and average order value.

Top Products & Customers: Shows a list of the top 5 products by sales and top 5 customers by revenue.

Revenue by Region: Visualizes regional revenue distribution using a bar chart.

Date Range Filtering: Allows users to filter all analytics data by selecting a start and end date.

Prerequisites
Before you begin, ensure you have the following installed:

Node.js & npm: The application requires a Node.js environment.

Backend API: This frontend is designed to work with a specific backend API running at https://backendlogic-csvx.onrender.com/. Please ensure this service is active and accessible.

Installation
Follow these steps to set up and run the project locally:

Clone the repository or save the project files to your local machine.

Navigate to the project's root directory in your terminal.

Install the required dependencies by running the following command:

npm install echarts-for-react

Start the development server:

npm start

The application will now be running on http://localhost:3000 (or another port if 3000 is in use).

Project Structure
The codebase is organized into modular React components for better maintainability and reusability.

App.js: The root component that renders the main dashboard.

Dashboard.js: The primary component that manages state, handles API calls, and renders the key analytics cards and tables.

DateRangePicker.js: A component for selecting the start and end dates.

TopProducts.js: Fetches and displays the top 5 products by sales.

TopCustomers.js: Fetches and displays the top 5 customers by total spent.

Revenue.js: Fetches and visualizes regional revenue using a bar chart.

API Endpoints
The frontend application communicates with the backend API using the following endpoints:

GET /analytics/revenue?startDate={date}&endDate={date}

GET /analytics/average?startDate={date}&endDate={date}

GET /analytics/orders?startDate={date}&endDate={date}

GET /analytics/top-products?startDate={date}&endDate={date}

GET /analytics/top-customers?startDate={date}&endDate={date}

GET /analytics/region-revenue?startDate={date}&endDate={date}