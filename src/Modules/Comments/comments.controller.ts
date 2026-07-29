import { Router } from "express";
import { validation } from "../../Middleware/validation.middleware";
import * as CommentValidation from "./comments.validation";
import { authorization, authrntication } from "../../Middleware/authentication.middleware";
import { TokenTypeEnum, RoleEnum } from "../../Utils/enums/auth.enum";
import commentsService from "./comments.service";
const router: Router = Router({ mergeParams: true });

router.post(
    "/create-comment",
    authrntication({ TokenType: TokenTypeEnum.ACCESS }),
    authorization({ accessRole: [RoleEnum.USER, RoleEnum.ADMIN] }),
    validation(CommentValidation.createCommentSchema),
    commentsService.createComment
)

router.post(
    "/:commentId/reply",
    authrntication({ TokenType: TokenTypeEnum.ACCESS }),
    authorization({ accessRole: [RoleEnum.USER, RoleEnum.ADMIN] }),
    validation(CommentValidation.createReplySchema),
    commentsService.createReply
)

router.patch(
    "/react-to-comment/:commentId",
    authrntication({ TokenType: TokenTypeEnum.ACCESS }),
    authorization({ accessRole: [RoleEnum.USER, RoleEnum.ADMIN] }),
    validation(CommentValidation.reactCommentSchema),
    commentsService.reactToComment
)


export default router;