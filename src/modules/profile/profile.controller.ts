import type { Request, Response } from "express";
import { profileService } from "./profile.service";

const createProfile = async (req: Request, res: Response) => {
    try {
        const result = await profileService.createProfileDB(req.body);
        res.status(201).json({
        success: true,
        message: "profile created successfully!",
        data: result.rows[0],
    })
    } catch (error: any) {
        res.status(400).json({
      success: false,
      message: error?.message,
      error: error,
    });
    }
}

export const profileController = {
    createProfile,
}