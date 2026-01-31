const express = require('express');
const app = express();

app.use(express.json());

// Books routes
const bookRoutes = require('./Routes/bookRoutes');
app.use('/api/books', bookRoutes);

// Issue / Borrow routes
const issueRoutes = require('./Routes/issueRoute');
app.use('/api/issue', issueRoutes);

const PORT = 5001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
