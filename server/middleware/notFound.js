const notFound = (req, res) => {
  res.status(404).json({
    success: false,
    error: {
      statusCode: 404,
      message: `Route ${req.method} ${req.originalUrl} not found`,
    },
  });
};

export default notFound;
