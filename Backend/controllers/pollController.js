const Poll = require('../models/poll');
const { supabase } = require('../services/supabase');

class PollController {
  static async createPoll(req, res) {
    try {
      const { title, description, category_id, options, ...settings } = req.body;
      const creator_id = req.user.id;

      // Create the poll
      const poll = await Poll.create({
        title,
        description,
        category_id,
        creator_id,
        ...settings
      });

      // Add poll options
      const pollOptions = options.map(option => ({
        poll_id: poll.id,
        text: option.text,
        image_url: option.image_url
      }));

      const { error } = await supabase
        .from('poll_options')
        .insert(pollOptions);

      if (error) {
        // Rollback poll creation if options fail
        await supabase.from('polls').delete().eq('id', poll.id);
        throw error;
      }

      res.status(201).json(poll);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async getPoll(req, res) {
    try {
      const poll = await Poll.findById(req.params.id);
      if (!poll) {
        return res.status(404).json({ error: 'Poll not found' });
      }
      res.json(poll);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async getPolls(req, res) {
    try {
      const { category, status, search, page = 1, limit = 10 } = req.query;
      const { data, total } = await Poll.list({
        category,
        status,
        search,
        page: parseInt(page),
        limit: parseInt(limit)
      });
      res.json({ data, total, page: parseInt(page), limit: parseInt(limit) });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = PollController;