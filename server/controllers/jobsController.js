
exports.search = async (req, res) => {
  // Stub: integrate real job APIs later
  const { q = "", location = "" } = req.query;
  res.json({ jobs: [
    { title: "Data Scientist", company: "ExampleCorp", location: location || "Remote", url: "#" },
    { title: "ML Engineer", company: "Sample Labs", location: location || "Remote", url: "#" }
  ]});
};
