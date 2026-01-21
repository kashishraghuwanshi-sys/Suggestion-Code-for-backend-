INSERT INTO questions (question_text, options)
SELECT * FROM (VALUES
('Weekend preference?', ARRAY['Partying','Sleeping/Rest','Working/Side projects','Traveling/Exploring','Family time']),
('Preferred outing style?', ARRAY['Big group hangouts','Small close friends','Date / one-on-one','Solo adventures','Stay at home']),
('Morning or night person?', ARRAY['Definitely morning','Mostly morning','Neutral','Mostly night','Definitely night']),
('Drinks/Smoking frequency?', ARRAY['Never','Rarely','Socially','Often','Prefer not to say']),
('Travel preference?', ARRAY['Backpacking / budget travel','Luxury travel','Short weekend trips','Road trips','I don’t travel much']),
('Work style?', ARRAY['Team collaborator','Independent worker','Flexible / hybrid','Prefer routine','Always learning/side projects']),
('Decision making?', ARRAY['Impulsive','Quick but thoughtful','Balanced','Slow & careful','Discuss with family/friends']),
('Favorite weekend activity?', ARRAY['Sports / gym','Movies / series','Reading / learning','Photography / art','Cooking / food']),
('Openness to relocate?', ARRAY['Yes, easily','Maybe for right opportunity','Prefer local but open sometimes','Unlikely','Never']),
('Preferred conversation style?', ARRAY['Deep philosophical','Fun & casual','Technical / work-related','Short & to-the-point','Friendly & storytelling']),
('Plans for next 5 years?', ARRAY['Career growth','Travel & experiences','Settle down / family','Start a business','Learn new skills / study']),
('Social media usage?', ARRAY['Very active','Active occasionally','Use for work only','Minimal','Not at all']),
('Comfort with pets?', ARRAY['Love them, own one','Love them, don’t own','Neutral','Prefer none around','Allergic / can’t']),
('Movie preference?', ARRAY['Romance / Drama','Action / Thriller','Documentary / Real-life','Comedy','Experimental / Indie']),
('How do you handle conflict?', ARRAY['Confront directly','Calm discussion','Avoid & cool down','Compromise quickly','Seek mediation'])
) AS t(q, o)
WHERE NOT EXISTS (SELECT 1 FROM questions WHERE question_text = t.q);