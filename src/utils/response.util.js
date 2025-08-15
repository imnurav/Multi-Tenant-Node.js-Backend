export const success = (res, data = {}, message = "Success") => {
  return res.json({ success: true, message, data });
};

export const failure = (res, error, status = 500) => {
  return res.status(status).json({ success: false, error });
};
