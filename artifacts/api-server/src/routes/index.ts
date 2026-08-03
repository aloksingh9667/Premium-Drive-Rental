import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import paymentRouter from "./payment";
import carsRouter from "./cars";
import categoriesRouter from "./categories";
import brandsRouter from "./brands";
import locationsRouter from "./locations";
import bookingsRouter from "./bookings";
import userRouter from "./user";
import wishlistRouter from "./wishlist";
import reviewsRouter from "./reviews";
import walletRouter from "./wallet";
import couponsRouter from "./coupons";
import blogRouter from "./blog";
import dashboardRouter from "./dashboard";
import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(paymentRouter);
router.use(carsRouter);
router.use(categoriesRouter);
router.use(brandsRouter);
router.use(locationsRouter);
router.use(bookingsRouter);
router.use(userRouter);
router.use(wishlistRouter);
router.use(reviewsRouter);
router.use(walletRouter);
router.use(couponsRouter);
router.use(blogRouter);
router.use(dashboardRouter);
router.use(adminRouter);

export default router;
