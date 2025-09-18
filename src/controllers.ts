import { Request, Response } from "express";

export const getHello = async (req: Request, res: Response) => {
  res.json({
    message: "Hello world!",
  });
};

export const postStxRequest = async (req: Request, res: Response) => {
  const address = req.body?.address;

  if (!address) {
    return res.status(400).json({
      message: "Address is required.",
    });
  }

  // TODO

  res.json({
    message: `Successfully sent 25 STX to ${address}!`,
  });
};
