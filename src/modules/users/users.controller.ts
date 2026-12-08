import type { Request, Response } from "express";
import { userService } from "./users.service";

const getAllUsers = async (req: Request, res: Response) => {
  try {
    const result = await userService.getAllUsersDB()
    // console.log(result);
    res.status(200).json({
      success: true,
      message: "User retrived successfully!",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
}

const createUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.createUserDB(req.body)
    res.status(201).json({
      success: true,
      message: "User created!",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
}

const getSingelUser =  async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await userService.getSingelUserDB(id as string)
    res.status(200).json({
      success: true,
      message: "User retrived successfully!",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
}

const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await userService.deleteUserDB(id as string)
    if (result.rowCount === 0) {
        res.status(200).json({
      success: true,
      message: "User not found!" ,
      
    });
    }

    res.status(200).json({
      success: false,
      message: "User deleted successfully!",
    //   data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
}


const updateUser =  async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await userService.updateUserDB(id as string, req.body)
    if (result.rowCount === 0) {
        res.status(200).json({
      success: true,
      message: "User not found!" ,
      
    });
    } 

    res.status(200).json({
      success: true,
      message: "User updated successfully!",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
}
export const usersController = {
    getAllUsers,
    createUser,
    getSingelUser,
    deleteUser,
    updateUser
}