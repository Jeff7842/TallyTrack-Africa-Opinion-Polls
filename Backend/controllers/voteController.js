const Poll = require('../models/poll');
const { supabase } = require('../services/supabase');

class VoteController {
  static async castVote(req, res) {
    try {
      const { poll_id, option_id } = req.body;
      const user_id = req.user.id;

      // Check if poll exists and is active
      const { data: poll, error: pollError } = await supabase
        .from('polls')
        .select('status, voting_type')
        .eq('id', poll_id)
        .single();

      if (pollError) throw pollError;
      if (!poll || poll.status !== 'active') {
        return res.status(400).json({ error: 'Poll is not active' });
      }

      // Check if option exists
      const { data: option, error: optionError } = await supabase
        .from('poll_options')
        .select('id')
        .eq('id', option_id)
        .eq('poll_id', poll_id)
        .single();

      if (optionError) throw optionError;
      if (!option) {
        return res.status(400).json({ error: 'Invalid option' });
      }

      // Check if user already voted (for single choice polls)
      if (poll.voting_type === 'single') {
        const { data: existingVote, error: voteError } = await supabase
          .from('votes')
          .select('id')
          .eq('poll_id', poll_id)
          .eq('user_id', user_id)
          .single();

        if (voteError && voteError.code !== 'PGRST116') throw voteError;
        if (existingVote) {
          return res.status(400).json({ error: 'You have already voted in this poll' });
        }
      }

      // Record the vote
      const { data: vote, error: insertError } = await supabase
        .from('votes')
        .insert({
          poll_id,
          option_id,
          user_id
        })
        .select()
        .single();

      if (insertError) throw insertError;

      // Update option vote count
      await supabase.rpc('increment_vote_count', { option_id });

      // Get updated poll data
      const updatedPoll = await Poll.findById(poll_id);

      // Emit realtime update
      const io = req.app.get('io');
      io.to(poll_id).emit('voteUpdate', updatedPoll);

      res.json({ success: true, poll: updatedPoll });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async getResults(req, res) {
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
}

module.exports = VoteController;