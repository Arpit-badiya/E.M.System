const employees = [
    {
      id: 1,
      firstName: "Aarav",
      email: "employee@example.com",
      password: "123",
      tasks: [
        {
          taskTitle: "Submit monthly report",
          taskDescription: "Compile and submit the monthly performance report.",
          taskDate: "2025-06-12",
          category: "Reporting",
          active: true,
          newTask: false,
          completed: false,
          failed: false
        },
        {
          taskTitle: "Client follow-up",
          taskDescription: "Follow up with the client on the recent proposal.",
          taskDate: "2025-06-13",
          category: "Client Relations",
          active: false,
          newTask: true,
          completed: false,
          failed: false
        },
        {
          taskTitle: "Team meeting preparation",
          taskDescription: "Prepare presentation slides for the weekly team meeting.",
          taskDate: "2025-06-14",
          category: "Meetings",
          active: false,
          newTask: false,
          completed: true,
          failed: false
        }
      ],
      taskCount: {
        active: 1,
        newTask: 1,
        completed: 2,
        failed: 1
      }
    },
    {
      id: 2,
      firstName: "Rohan",
      email: "employee2@example.com",
      password: "123",
      tasks: [
        {
          taskTitle: "Code review",
          taskDescription: "Review code submissions and provide feedback.",
          taskDate: "2025-06-12",
          category: "Development",
          active: true,
          newTask: false,
          completed: false,
          failed: false
        },
        {
          taskTitle: "Database optimization",
          taskDescription: "Optimize database queries for better performance.",
          taskDate: "2025-06-13",
          category: "Database Management",
          active: false,
          newTask: true,
          completed: false,
          failed: false
        },
        {
          taskTitle: "Deploy new feature",
          taskDescription: "Deploy the new feature update to the production server.",
          taskDate: "2025-06-14",
          category: "Deployment",
          active: false,
          newTask: false,
          completed: true,
          failed: false
        }
      ],
      taskCount: {
        active: 1,
        newTask: 1,
        completed: 1,
        failed: 0
      }
    },
    {
      id: 3,
      firstName: "Priya",
      email: "employee3@example.com",
      password: "123",
      tasks: [
        {
          taskTitle: "Product testing",
          taskDescription: "Test the new product features before launch.",
          taskDate: "2025-06-15",
          category: "Quality Assurance",
          active: true,
          newTask: false,
          completed: false,
          failed: false
        },
        {
          taskTitle: "Bug fixing",
          taskDescription: "Fix reported bugs from the latest sprint.",
          taskDate: "2025-06-16",
          category: "Development",
          active: false,
          newTask: true,
          completed: false,
          failed: false
        },
        {
          taskTitle: "Update documentation",
          taskDescription: "Improve and update technical documentation.",
          taskDate: "2025-06-17",
          category: "Documentation",
          active: false,
          newTask: false,
          completed: true,
          failed: false
        }
      ],
      taskCount: {
        active: 2,
        newTask: 1,
        completed: 2,
        failed: 1
      }
    },
    {
      id: 4,
      firstName: "Ishaan",
      email: "employee4@example.com",
      password: "123",
      tasks: [
        {
          taskTitle: "Social media campaign",
          taskDescription: "Design and schedule posts for the upcoming campaign.",
          taskDate: "2025-06-18",
          category: "Marketing",
          active: true,
          newTask: false,
          completed: false,
          failed: false
        },
        {
          taskTitle: "Market research",
          taskDescription: "Analyze competitor strategies and industry trends.",
          taskDate: "2025-06-19",
          category: "Market Analysis",
          active: false,
          newTask: true,
          completed: false,
          failed: false
        },
        {
          taskTitle: "Prepare financial report",
          taskDescription: "Compile financial data for the monthly review.",
          taskDate: "2025-06-20",
          category: "Finance",
          active: false,
          newTask: false,
          completed: true,
          failed: false
        }
      ],
      taskCount: {
        active: 1,
        newTask: 2,
        completed: 1,
        failed: 1
      }
    },
    {
      id: 5,
      firstName: "Neha",
      email: "employee5@example.com",
      password: "123",
      tasks: [
        {
          taskTitle: "Customer support training",
          taskDescription: "Train new customer support representatives.",
          taskDate: "2025-06-21",
          category: "Training",
          active: true,
          newTask: false,
          completed: false,
          failed: false
        },
        {
          taskTitle: "Handle customer complaints",
          taskDescription: "Resolve customer complaints and improve service ratings.",
          taskDate: "2025-06-22",
          category: "Customer Relations",
          active: false,
          newTask: true,
          completed: false,
          failed: false
        },
        {
          taskTitle: "Update user guidelines",
          taskDescription: "Review and enhance user guidelines for better clarity.",
          taskDate: "2025-06-23",
          category: "Documentation",
          active: false,
          newTask: false,
          completed: true,
          failed: false
        }
      ],
      taskCount: {
        active: 1,
        newTask: 1,
        completed: 1,
        failed: 0
      }
    }
  ];
      
  
        
const admin = [
    {
        "id": 1,
        "email": "admin@example.com",
        "password": "123"
    }
];


export const setLocalStorage = ()=>{
    localStorage.setItem("employees", JSON.stringify(employees));
    localStorage.setItem("admin",JSON.stringify(admin))

}
export const getLocalStorage = ()=>{
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))
    
    return{employees,admin}

}