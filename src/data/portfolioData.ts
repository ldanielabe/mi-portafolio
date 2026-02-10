export const portfolioData = {
    personal: {
        name: "Daniela",
        role: {
            en: "Systems Engineer & Front-End Developer",
            es: "Ingeniera de Sistemas y Desarrolladora Front-End",
        },
        email: "ldanielabe97@gmail.com",
        github: "https://github.com/ldanielabe",
        linkedin: "https://www.linkedin.com/in/ldanielabe",
    },

    bio: {
        en: `
I’m a Systems Engineer and Front-End Developer with 3+ years of experience building responsive, scalable, and high-performance web applications using React, Vue, PHP, MySQL, and Node.js.

I specialize in creating modern interfaces, optimizing performance, and transforming complex problems into simple and effective digital solutions. Across multiple projects, I have improved performance by up to 98% and developed advanced 3D tools using Three.js to replace key functionalities that Photoshop is discontinuing.

I’m passionate about clean code, collaborative teamwork, and continuous learning. I enjoy working with innovative teams and building impactful digital products.
    `,
        es: `
Soy Ingeniera de Sistemas y Desarrolladora Front-End con más de 3 años de experiencia creando aplicaciones web modernas, escalables y de alto rendimiento utilizando React, Vue, PHP, MySQL y Node.js.

Me especializo en construir interfaces modernas, optimizar el rendimiento y transformar problemas complejos en soluciones digitales simples y efectivas. En múltiples proyectos he mejorado el rendimiento hasta en un 98% y he desarrollado herramientas 3D con Three.js para reemplazar funcionalidades clave que Photoshop descontinuará.

Me apasiona el código limpio, el trabajo en equipo y el aprendizaje continuo. Disfruto trabajar en equipos innovadores y crear productos digitales de alto impacto.
    `,
    },

    techStack: [
        "React",
        "Vue",
        "TypeScript",
        "JavaScript",
        "Node.js",
        "PHP",
        "Laravel",
        "MySQL",
        "Three.js",
        "Tailwind CSS",
        "Git",
    ],


    softSkills: {
        en: [
            "Problem-solving mindset",
            "Clean code advocate",
            "Performance optimization focus",
            "Agile & Scrum experience",
            "Team collaboration",
            "Continuous learner",
        ],
        es: [
            "Mentalidad orientada a la resolución de problemas",
            "Buenas prácticas y código limpio",
            "Enfoque en optimización de rendimiento",
            "Experiencia en metodologías ágiles (Scrum)",
            "Trabajo en equipo",
            "Aprendizaje continuo",
        ],
    },

    projects: [
        {
            title: "3D Editing Tool",
            description: {
                en: "Advanced 3D editor built with Three.js allowing real-time customization of textures, colors, lighting and scale. Replaces key Photoshop functionalities.",
                es: "Editor 3D avanzado desarrollado con Three.js que permite personalizar texturas, colores, iluminación y escala en tiempo real.",
            },
            image: "/projects/3d-tool.jpg", // opcional si haces thumbnail
            video: "https://drive.google.com/file/d/1WtSJWdVQm_fYJKOQPR-JOIrXynoGPQob/view",
            github: null,
            live: null,
            tech: ["React", "Three.js", "Node.js"],
        },

        {
            title: "Plantar",
            description: {
                en: "Lunar calendar system for agricultural management allowing specialists to schedule crop treatments and alerts.",
                es: "Sistema de calendario lunar para gestión agrícola que permite programar tratamientos y alertas para cultivos.",
            },
            image: "/projects/plantar.jpg",
            video: null,
            github: null,
            live: null,
            tech: ["React", "Laravel", "MySQL"],
        },

        {
            title: "Quiz Challenge",
            description: {
                en: "Interactive quiz application with dynamic state management and responsive design.",
                es: "Aplicación interactiva de preguntas con manejo dinámico de estado y diseño responsive.",
            },
            image: "/projects/quiz.jpg",
            video: null,
            github: "https://github.com/ldanielabe/QuizChallenge",
            live: "https://QUIZ-URL.vercel.app",
            tech: ["React", "TypeScript", "Tailwind"],
        },

        {
            title: "Quasar App",
            description: {
                en: "Modern web application built with clean architecture and optimized performance.",
                es: "Aplicación web moderna construida con arquitectura limpia y rendimiento optimizado.",
            },
            image: "/projects/quasar.jpg",
            video: null,
            github: "https://github.com/ldanielabe/QuasarApp",
            live: "https://QUASAR-URL.vercel.app",
            tech: ["Vue", "Quasar", "JavaScript"],
        },
    ],


    experience: [
        {
            company: "Graphic Market Company",
            role: {
                en: "Frontend Developer",
                es: "Desarrolladora Frontend",
            },
            period: "August 2021 – September 2023",
            description: {
                en: `
• Improved monitoring efficiency by 98% by developing production calculation tools using Node.js and AWS Lambda integrated with Notion.
• Reduced file upload times by 60% by optimizing FTP transfer systems.
• Developed a 3D editing tool using Three.js allowing customization of color, texture, scale, rotation, and lighting — replacing 100% of key Photoshop functionalities being discontinued.
        `,
                es: `
• Mejoré en un 98% el monitoreo del trabajo desarrollando soluciones con Node.js y AWS Lambda integradas con Notion.
• Reduje en un 60% los tiempos de carga optimizando el envío de archivos por FTP.
• Desarrollé una herramienta de edición 3D con Three.js que permite modificar color, textura, escala, rotación e iluminación, reemplazando el 100% de funcionalidades clave que Photoshop descontinuará.
        `,
            },
            tech: ["Vue.js", "React.js", "Three.js", "Node.js", "Lambda", "Golang", "MySQL"],
        },

        {
            company: "MDS Digital S.A.S.",
            role: {
                en: "Frontend Developer",
                es: "Desarrolladora Frontend",
            },
            period: "January 2021 – June 2021",
            description: {
                en: `
• Optimized work time by 98% by developing a predictive maintenance platform.
• Improved campaign tracking by 95% creating dynamic dashboards and reports for Gatorade and Netflix.
        `,
                es: `
• Optimicé en un 98% los tiempos de trabajo desarrollando una plataforma de mantenimiento predictivo.
• Mejoré en un 95% el seguimiento de campañas creando dashboards dinámicos y reportes para Gatorade y Netflix.
        `,
            },
            tech: ["React.js", "MySQL", "DataStudio", "PHP", "Laravel"],
        },

        {
            company: "Labco Innovación S.A.S.",
            role: {
                en: "Frontend Developer",
                es: "Desarrolladora Frontend",
            },
            period: "June 2018 – August 2018",
            description: {
                en: `
• Improved frontend structure and design performance by 98% creating content and layouts for multiple organizations.
        `,
                es: `
• Mejoré en un 98% la estructura y diseño frontend creando contenido y maquetación para múltiples organizaciones.
        `,
            },
            tech: ["WordPress", "MySQL", "CSS3", "JavaScript", "Bootstrap"],
        },
    ],

    education: [
        {
            title: "Systems Engineering",
            institution: "Universidad Francisco de Paula Santander",
            year: "2021",
        },
        {
            title: "Technical Systems",
            institution: "SENA",
            year: "2014",
        },
    ],

    certifications: [
        "React PRO – Udemy (In Progress)",
        "Android Backend Development – Apps.co (2019)",
        "Front End Development – Capacítate para el Empleo (2017)",
    ],
};
