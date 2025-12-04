const { createClient } = require('@supabase/supabase-js');
const config = require('../../config');

const authenticateJWT = async (req, res, next) => {
    // Skip JWT check for health endpoint and API docs
    const publicPaths = ['/health', '/api-docs'];
    const fullPath = req.baseUrl + req.path;

    if (publicPaths.some(path => req.path === path || req.path.startsWith(path) || fullPath.startsWith(path))) {
        return next();
    }

    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                error: {
                    message: 'Authorization token is required',
                    status: 401
                }
            });
        }

        const token = authHeader.substring(7);

        // Create a Supabase client with the user's JWT token
        const supabase = createClient(
            config.supabase.url,
            config.supabase.anonKey,
            {
                global: {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            }
        );

        // Verify JWT token with Supabase
        const { data: { user }, error } = await supabase.auth.getUser(token);

        if (error || !user) {
            return res.status(401).json({
                error: {
                    message: 'Invalid or expired token',
                    status: 401
                }
            });
        }

        // Attach user to request object
        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({
            error: {
                message: 'Authentication failed',
                status: 401
            }
        });
    }
};

module.exports = { authenticateJWT };
