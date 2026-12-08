import { Router } from "express";
import { usersController } from "./users.controller";
import auth from "../../middleware/auth";


const router = Router()

router.get('/', auth("admin", "agent", "users", "member"), usersController.getAllUsers);
router.post("/", usersController.createUser);
router.get("/:id", usersController.getSingelUser);
router.delete("/:id", usersController.deleteUser );
router.put("/:id", usersController.updateUser);
export const userRoute = router;


