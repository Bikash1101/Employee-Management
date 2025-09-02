// localStorage.clear()
const employees = [
  {
    "id": 1,
    "firstname": "Sarthak",
    "email": "employee1@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Prepare Report",
        "desc": "Prepare monthly sales report",
        "date": "2025-09-01",   
        "category": "Reporting",
        "active": true,
        "newtask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Team Meeting",
        "desc": "Attend weekly team sync meeting",
        "date": "2025-09-02",
        "category": "Meeting",
        "active": false,
        "newtask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Client Feedback",
        "desc": "Collect feedback from client",
        "date": "2025-09-03",
        "category": "Client",
        "active": true,
        "newtask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Update CRM",
        "desc": "Update CRM system with latest leads",
        "date": "2025-09-05",
        "category": "CRM",
        "active": false,
        "newtask": true,
        "completed": false,
        "failed": true
      }
    ],
    "taskCount": {
      "active": 2,
      "newtask": 2,
      "completed": 1,
      "failed": 1
    }
  },
  {
    "id": 2,
    "firstname": "Ananya",
    "email": "employee2@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Database Backup",
        "desc": "Backup project database",
        "date": "2025-09-01",
        "category": "Maintenance",
        "active": false,
        "newtask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Bug Fixing",
        "desc": "Fix login page errors",
        "date": "2025-09-02",
        "category": "Development",
        "active": true,
        "newtask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Code Review",
        "desc": "Review team code submissions",
        "date": "2025-09-04",
        "category": "Review",
        "active": true,
        "newtask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Update Docs",
        "desc": "Update project documentation",
        "date": "2025-09-05",
        "category": "Documentation",
        "active": false,
        "newtask": false,
        "completed": false,
        "failed": true
      },
      {
        "title": "Deployment",
        "desc": "Deploy new version to staging",
        "date": "2025-09-07",
        "category": "Deployment",
        "active": true,
        "newtask": false,
        "completed": false,
        "failed": false
      }
    ],
    "taskCount": {
      "active": 3,
      "newtask": 1,
      "completed": 1,
      "failed": 1
    }
  },
  {
    "id": 3,
    "firstname": "Rohit",
    "email": "employee3@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "UI Design",
        "desc": "Create mockups for new dashboard",
        "date": "2025-09-01",
        "category": "Design",
        "active": true,
        "newtask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Client Call",
        "desc": "Discuss requirements with client",
        "date": "2025-09-02",
        "category": "Client",
        "active": false,
        "newtask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Prototype",
        "desc": "Build prototype of dashboard",
        "date": "2025-09-03",
        "category": "Development",
        "active": true,
        "newtask": false,
        "completed": false,
        "failed": false
      }
    ],
    "taskCount": {
      "active": 2,
      "newtask": 1,
      "completed": 1,
      "failed": 0
    }
  },
  {
    "id": 4,
    "firstname": "Priya",
    "email": "employee4@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Security Audit",
        "desc": "Run security checks on server",
        "date": "2025-09-01",
        "category": "Security",
        "active": false,
        "newtask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "API Testing",
        "desc": "Test new API endpoints",
        "date": "2025-09-02",
        "category": "Testing",
        "active": true,
        "newtask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Error Logs",
        "desc": "Analyze server error logs",
        "date": "2025-09-04",
        "category": "Monitoring",
        "active": false,
        "newtask": false,
        "completed": false,
        "failed": true
      },
      {
        "title": "Optimize Queries",
        "desc": "Improve database query performance",
        "date": "2025-09-05",
        "category": "Database",
        "active": true,
        "newtask": false,
        "completed": false,
        "failed": false
      }
    ],
    "taskCount": {
      "active": 2,
      "newtask": 1,
      "completed": 1,
      "failed": 1
    }
  },
  {
    "id": 5,
    "firstname": "Amit",
    "email": "employee5@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Social Media Post",
        "desc": "Design and post on LinkedIn",
        "date": "2025-09-01",
        "category": "Marketing",
        "active": true,
        "newtask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Campaign Analysis",
        "desc": "Analyze ad campaign performance",
        "date": "2025-09-02",
        "category": "Analytics",
        "active": false,
        "newtask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Email Newsletter",
        "desc": "Send newsletter to subscribers",
        "date": "2025-09-03",
        "category": "Communication",
        "active": true,
        "newtask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "SEO Audit",
        "desc": "Run SEO audit for company website",
        "date": "2025-09-04",
        "category": "SEO",
        "active": false,
        "newtask": false,
        "completed": false,
        "failed": true
      },
      {
        "title": "Content Writing",
        "desc": "Write blog post for website",
        "date": "2025-09-05",
        "category": "Content",
        "active": true,
        "newtask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Ad Design",
        "desc": "Design banner ads",
        "date": "2025-09-06",
        "category": "Design",
        "active": false,
        "newtask": true,
        "completed": false,
        "failed": false
      }
    ],
    "taskCount": {
      "active": 2,
      "newtask": 2,
      "completed": 1,
      "failed": 1
    }
  }
];


const admin = [
    {
    "id": 101,
    "email": "admin@example.com",
    "password": "123"
  }
]


export const setLocalStorage= ()=>{
    localStorage.setItem('employees' , JSON.stringify(employees))
    localStorage.setItem('admin' , JSON.stringify(admin))
}

export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem('employees')) || [];
    const admin = JSON.parse(localStorage.getItem('admin')) || [];
    // console.log(employees , admin)

    return {employees , admin};
}