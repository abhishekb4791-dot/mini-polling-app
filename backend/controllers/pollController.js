let polls = [
  {
    id: "1",
    title: "Favorite color?",
    options: [
      { text: "Red", votes: 0 },
      { text: "Blue", votes: 0 },
      { text: "Green", votes: 0 },
    ],
  },
  {
    id: "2",
    title: "Best programming language?",
    options: [
      { text: "JS", votes: 0 },
      { text: "Python", votes: 0 },
      { text: "Java", votes: 0 },
    ],
  },
];

// GET ALL POLLS
exports.getPolls = (req, res) => {
  res.json(polls);
};

// GET POLL BY ID
exports.getPollById = (req, res) => {
  const poll = polls.find(p => p.id === req.params.id);
  if (!poll) return res.status(404).send("Poll not found");
  res.json(poll);
};

// CREATE POLL
exports.createPoll = (req, res) => {
  const { title, options } = req.body;

  if (!title || !options || options.length < 2) {
    return res.status(400).json({ message: "Title and at least 2 options required" });
  }

  const newPoll = {
    id: Date.now().toString(),
    title,
    options: options.map(opt => ({
      text: opt,
      votes: 0,
    })),
  };

  polls.push(newPoll);
  res.status(201).json(newPoll);
};

// VOTE
exports.vote = (req, res) => {
  const poll = polls.find(p => p.id === req.params.id);
  if (!poll) return res.status(404).send("Poll not found");

  const { optionIndex } = req.body;
  if (optionIndex === undefined || !poll.options[optionIndex]) {
    return res.status(400).send("Invalid option");
  }

  poll.options[optionIndex].votes += 1;
  res.json(poll);
};

// RESULTS
exports.results = (req, res) => {
  const poll = polls.find(p => p.id === req.params.id);
  if (!poll) return res.status(404).send("Poll not found");
  res.json(poll);
};
