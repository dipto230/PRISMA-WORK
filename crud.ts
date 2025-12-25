import { prisma } from "./lib/prisma";


async function run() {
    // const createUser = await prisma.user.create({
    //     data: {
    //         name: "dipto roy",
    //         email:"roy@next.com"
    //     }
    // })
        // console.log("created user", createUser)
    
    //create post for user id = 1

    // const createPost = await prisma.post.create({
    //     data: {
    //         title: "Database Design and Data Management System",
    //         content: "This project focuses on designing and managing a structured database system to store, retrieve, and maintain data efficiently. It includes identifying entities, defining relationships, applying primary and foreign keys, and writing SQL queries to ensure data integrity and accuracy. The system is designed to support real-world operations with proper normalization and optimized queries.",
    //         authorId:1
            
    //     }

    // })
    // console.log("created post", createPost)

    //create profile data

    // const createdProfile = await prisma.profile.create({
    //     data: {
    //         bio: "I am a motivated developer with a strong interest in database design and backend development. I enjoy working with relational databases, designing efficient schemas, and writing optimized SQL queries to solve real-world problems.",
    //         userId:1
    //     }
    // })
    // console.log("Created profile", createdProfile)
    // const users = await prisma.user.findMany({
    //     // include: {
    //     //     posts: true,
    //     //     profile: true
    //     // }
    //     select: {
    //         id: true,
    //         name: true,
    //         email:true,
    //         posts: true,
    //         profile:true
    //     }
    // });
    // console.dir(users,{depth:Infinity})

    //update user data

    // const updateUser = await prisma.profile.update({
    //     where: {
    //         userId:1
    //     },
    //     data: {
    //         bio: "I am a backend-focused developer skilled in database modeling, SQL, and schema design. I work with relational databases, foreign key constraints, and query optimization to build reliable and scalable data-driven applications.",
    //         // dateOfBirth:
    //     },
    //     select: {
    //         id: true,
    //         bio: true,
    //         user: {
    //             select: {
    //                 name: true,
    //                 email:true
    //             }
    //         }
    //     }
    // })
    // console.log("Updated user", updateUser)
    //delete user
    // const deleteUser = await prisma.user.delete({
    //     where: {
    //         id:1
    //     }
    // })
    // console.log(deleteUser)

    //get user data  by  id

    // const getUserDataById = await prisma.user.findUnique({
    //     where: {
    //         id:2
    //     },
    //     include: {
    //         posts: true,
    //         profile:true
    //     }
        
    // })
    // console.log(getUserDataById)

    const upsertUser = await prisma.user.upsert({
        where: {
            email:"code@next.com"
        },
        update: {
            name:"code hero"
        },
        create: {
            name: "hero of code",
            email:"code@next.com"
        }
    })
    console.log("upsert user", upsertUser)
}
run()