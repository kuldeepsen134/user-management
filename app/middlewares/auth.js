import { handleError } from "../utils/helper.js";

export const authenticate = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
        return handleError(res, 'Authorization header missing', 401)
    }
    const token = authHeader.split(' ')[1];
    if (!token) {
        return handleError(res, 'Authorization Token missing', 401)
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return handleError(res, 'Authorization Invalid token', 401)
    }
}


export const isMaster = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
        return handleError(res, 'Authorization Token missing', 401)
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'Token missing' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (!decoded.role === 'master') {
            return handleError(res, 'Authorization master  can only accessible', 401)
        }

        req.user = decoded;
        next();

    } catch (error) {
        return handleError(res, 'Authorization Invalid token', 401)
    }
}

export const isSuperAdmin = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
        return res.status(401).json({ message: 'Token missing' });
    }
    const token = authHeader.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'Token missing' });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (!decoded.role === 'superadmin') {
            return handleError(res, 'Authorization super admin can accessible', 401)
        }
        req.user = decoded;
        next();
    } catch (error) {
        return handleError(res, 'Authorization Invalid token', 401)
    }
}