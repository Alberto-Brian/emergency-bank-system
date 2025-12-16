import prisma from "../../electron/utils/prisma"

const initTestDatabase = async () => {

}

const cleanDatabase = async () => {
    await prisma.user.deleteMany({});
}

export {
     initTestDatabase,
     cleanDatabase
}