import { db } from "@/lib/db";
import { DatabaseError } from "@/lib/errorClass";
import { catchError } from "@/lib/utils";

export const createUser = async (email: string, username: string, password: string) => {

    const [error] = await catchError(db.user.create({
        data: {
            email,
            username,
            password
        }
    }))

    if (error) {
        throw new DatabaseError(error)
    }
}

export const updateUserEmail = async (id: string, email: string) => {
    const [error] = await catchError(db.user.update({
        where: { id },
        data: { email }
    }))

    if (error) {
        throw new DatabaseError(error)
    }
}

export const updateUserName = async (email: string | undefined, name: string | undefined) => {
    const [error] = await catchError(db.user.update({
        where: { email },
        data: { name }
    }))

    if (error) {
        throw new DatabaseError(error)
    }
}


export const updateUserPassword = async (id: string, password: string) => {
    const [error] = await catchError(db.user.update({
        where: { id },
        data: { password }
    }))

    if (error) {
        throw new DatabaseError(error)
    }
}

export const updateUserImage = async (id: string, image: string) => {
    const [error] = await catchError(db.user.update({
        where: { id },
        data: { image }
    }))

    if (error) {
        throw new DatabaseError(error)
    }
}

export const updateUserUsernameAndBio = async (id: string, username: string, bio: string | undefined) => {
    const [error] = await catchError(db.user.update({
        where: { id },
        data: {
            username,
            bio
        }
    }))

    if (error) {
        throw new DatabaseError(error)
    }
}


export const getUserByEmail = async (email: string) => {

    const [error, user] = await catchError(db.user.findUnique({ where: { email }}))

    if (!error) {
        return user
    } else {
        throw new DatabaseError(error)
    }
}

export const getUserByUsername = async (username: string) => {
    
    const [error, user] = await catchError(db.user.findUnique({ where: { username }}))
    
    if (!error) {
        return user
    } else {
        throw new DatabaseError(error)
    }
}

export const getUserById = async (id: string) => {

    const [error, user] = await catchError(db.user.findUnique({ where: { id }}))

    if (!error) {
        return user
    } else {
        throw new DatabaseError(error)
    }
}


