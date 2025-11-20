const supabase = require('../config/db');

class Poll {
  static async create({ title, description, category_id, creator_id, voting_type = 'single', allow_comments = true, anonymous_voting = false, show_results_before_voting = false, require_verification = true, visibility = 'public', start_date = null, end_date = null }) {
    const { data, error } = await supabase
      .from('polls')
      .insert({
        title,
        description,
        category_id,
        creator_id,
        voting_type,
        allow_comments,
        anonymous_voting,
        show_results_before_voting,
        require_verification,
        visibility,
        start_date,
        end_date,
        status: start_date ? 'scheduled' : 'active'
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  static async findById(id) {
    const { data, error } = await supabase
      .from('polls')
      .select(`
        *,
        category:categories(*),
        options:poll_options(*),
        creator:profiles(username, avatar_url)
      `)
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  }

  static async update(id, updates) {
    const { data, error } = await supabase
      .from('polls')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  static async list({ category, status, search, page = 1, limit = 10 }) {
    let query = supabase
      .from('polls')
      .select(`
        *,
        category:categories(*),
        creator:profiles(username, avatar_url),
        options:poll_options(*)
      `, { count: 'exact' })
      .order('created_at', { ascending: false });

    if (category) query = query.eq('category_id', category);
    if (status) query = query.eq('status', status);
    if (search) query = query.ilike('title', `%${search}%`);

    const { data, error, count } = await query
      .range((page - 1) * limit, page * limit - 1);

    if (error) throw error;
    return { data, total: count };
  }
}

module.exports = Poll;