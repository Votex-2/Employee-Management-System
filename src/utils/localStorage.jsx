// localStorage.clear()

const employees = [
  {
    id: 1,
    firstName: "Abhishek",
    email: "employee1@gmail.com",
    password: "123",

    taskNumber: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Design Homepage",
        taskDescription: "Create a responsive homepage for the company website.",
        taskDate: "2026-12-30",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Create Login Page",
        taskDescription: "Develop a login page with email and password fields.",
        taskDate: "2026-12-25",
        category: "Development"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Fix Navbar",
        taskDescription: "Fix the alignment and responsiveness of the navbar.",
        taskDate: "2026-12-31",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Update Dashboard",
        taskDescription: "Update the dashboard layout according to requirements.",
        taskDate: "2026-12-26",
        category: "Development"
      }
    ]
  },

  {
    id: 2,
    firstName: "Priya",
    email: "employee2@gmail.com",
    password: "123",

    taskNumber: {
      active: 2,
      newTask: 3,
      completed: 5,
      failed: 0
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Prepare Project Report",
        taskDescription: "Prepare a detailed report of the ongoing project.",
        taskDate: "2026-12-30",
        category: "Documentation"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Team Meeting",
        taskDescription: "Attend the weekly team meeting and discuss progress.",
        taskDate: "2026-12-27",
        category: "Meeting"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Client Feedback",
        taskDescription: "Collect and analyze feedback from clients.",
        taskDate: "2026-12-31",
        category: "Communication"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Update Database",
        taskDescription: "Update the existing customer database.",
        taskDate: "2026-12-26",
        category: "Database"
      }
    ]
  },

  {
    id: 3,
    firstName: "Arjun",
    email: "employee3@gmail.com",
    password: "123",

    taskNumber: {
      active: 1,
      newTask: 4,
      completed: 2,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Build Contact Form",
        taskDescription: "Create a contact form with proper validation.",
        taskDate: "2026-12-30",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix Website Bugs",
        taskDescription: "Identify and fix minor website bugs.",
        taskDate: "2026-12-28",
        category: "Testing"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "API Integration",
        taskDescription: "Integrate the user authentication API.",
        taskDate: "2027-01-02",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Testing Login",
        taskDescription: "Test login functionality across different browsers.",
        taskDate: "2026-12-27",
        category: "Testing"
      }
    ]
  },

  {
    id: 4,
    firstName: "Sneha",
    email: "employee4@gmail.com",
    password: "123",

    taskNumber: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Dashboard UI",
        taskDescription: "Design a clean and user-friendly admin dashboard.",
        taskDate: "2026-12-30",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Update Profile Page",
        taskDescription: "Add profile editing functionality.",
        taskDate: "2026-12-28",
        category: "Development"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Responsive Design",
        taskDescription: "Make the website responsive for mobile devices.",
        taskDate: "2027-01-01",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Fix CSS Issues",
        taskDescription: "Resolve CSS layout and styling issues.",
        taskDate: "2026-12-26",
        category: "Development"
      }
    ]
  },

  {
    id: 5,
    firstName: "Rohan",
    email: "employee5@gmail.com",
    password: "123",

    taskNumber: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Develop Registration Page",
        taskDescription: "Build a registration page with form validation.",
        taskDate: "2026-12-30",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Write Documentation",
        taskDescription: "Write documentation for the project modules.",
        taskDate: "2026-12-28",
        category: "Documentation"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Performance Optimization",
        taskDescription: "Improve website loading speed and performance.",
        taskDate: "2027-01-02",
        category: "Optimization"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Deploy Website",
        taskDescription: "Deploy the website to the production server.",
        taskDate: "2026-12-27",
        category: "Deployment"
      }
    ]
  }
];

const admin = [
  {
    id: 1,
    firstName: "Amit",
    email: "admin@gmail.com",
    password: "123"
  }
];


export const setlocalStorage = ()=>{
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))
}

export const getLocalStorage = ()=>{
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))

    return {employees,admin}
    
    
    
}