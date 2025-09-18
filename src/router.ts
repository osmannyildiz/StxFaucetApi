import express from "express";
import { getHello, postStxRequest } from "./controllers";

export const router = express.Router();

router.route("/hello").get(getHello);
router.route("/stx-requests").post(postStxRequest);
