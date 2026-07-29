import { Request, Response, Router } from "express";
import { authorization, authrntication } from "../../Middleware/authentication.middleware";
import { RoleEnum, TokenTypeEnum } from "../../Utils/enums/auth.enum";
import postService from "./post.service";
import { validation } from "../../Middleware/validation.middleware";
import * as PostValidation from "./post.validation";
import { CommentsController } from "../index";
const router: Router = Router();
router.use("/:postId/comments", CommentsController);


router.post(
    "/create-post",
    authrntication({ TokenType: TokenTypeEnum.ACCESS }),
    authorization({ accessRole: [RoleEnum.USER] }),
    validation(PostValidation.createPostSchema),
    postService.createPost
)
router.patch(
    "/:postId/react",
    authrntication({ TokenType: TokenTypeEnum.ACCESS }),
    authorization({ accessRole: [RoleEnum.USER] }),
    validation(PostValidation.reactPostSchema),
    postService.reactToPost
)

router.get(
    "/",
    authrntication({ TokenType: TokenTypeEnum.ACCESS }),
    async (req: Request, res: Response) => {
        const data = await postService.getAllPosts(req.user);
        return res.status(200).json({ message: "Posts fetched successfully", data })
    }
)

export default router;
