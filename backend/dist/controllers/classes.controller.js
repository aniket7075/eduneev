"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteClass = exports.updateClass = exports.createClass = exports.getClasses = void 0;
const database_1 = require("../config/database");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const getClasses = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const tenantSchoolId = (0, auth_middleware_1.getTenantSchoolId)(req);
        // Delete any legacy standalone 'Kg' or 'KG' entry if present
        yield database_1.pool.query(`DELETE FROM classes WHERE LOWER(TRIM(name)) = 'kg'`).catch(() => null);
        // If specific branch is requested or non-super-admin, ensure standard classes exist for that branch
        if (tenantSchoolId) {
            const checkCount = yield database_1.pool.query('SELECT COUNT(*) FROM classes WHERE school_id = $1', [tenantSchoolId]);
            if (parseInt(checkCount.rows[0].count || '0') === 0) {
                yield database_1.pool.query(`
          INSERT INTO classes (school_id, name, section, capacity, description) VALUES
          ($1, 'Playgroup', 'A', 30, 'Playgroup (1.5 - 2.5 yrs)'),
          ($1, 'Nursery', 'A', 30, 'Nursery (2.5 - 3.5 yrs)'),
          ($1, 'LKG', 'A', 30, 'Junior KG / LKG (3.5 - 4.5 yrs)'),
          ($1, 'UKG', 'A', 30, 'Senior KG / UKG (4.5 - 6 yrs)'),
          ($1, 'Daycare', 'A', 20, 'Daycare Full Day Care')
        `, [tenantSchoolId]).catch(() => null);
            }
        }
        const isDistinct = req.query.distinct === 'true' || req.query.distinct === 'name';
        const selectClause = isDistinct
            ? `SELECT DISTINCT ON (LOWER(TRIM(c.name)))
                c.id, c.name, COALESCE(c.section, 'A') AS section, COALESCE(c.capacity, 30) AS capacity,
                c.description, c.created_at, c.class_teacher_id, c.school_id,
                s.name AS branch_name,
                u.first_name AS teacher_first_name, u.last_name AS teacher_last_name,
                COUNT(st.id)::int AS enrolled_count,
                GREATEST(COALESCE(c.capacity, 30) - COUNT(st.id)::int, 0)::int AS vacant_seats`
            : `SELECT c.id, c.name, COALESCE(c.section, 'A') AS section, COALESCE(c.capacity, 30) AS capacity,
                c.description, c.created_at, c.class_teacher_id, c.school_id,
                s.name AS branch_name,
                u.first_name AS teacher_first_name, u.last_name AS teacher_last_name,
                COUNT(st.id)::int AS enrolled_count,
                GREATEST(COALESCE(c.capacity, 30) - COUNT(st.id)::int, 0)::int AS vacant_seats`;
        const orderByClause = isDistinct
            ? `ORDER BY LOWER(TRIM(c.name)) ASC, c.created_at ASC`
            : `ORDER BY s.name ASC, c.created_at ASC, c.name ASC`;
        const result = yield database_1.pool.query(`${selectClause}
       FROM classes c
       LEFT JOIN schools s ON c.school_id = s.id
       LEFT JOIN users u ON c.class_teacher_id = u.id
       LEFT JOIN students st ON (
         st.is_active = true 
         AND (st.school_id = c.school_id OR (c.school_id IS NULL AND ($1::uuid IS NULL OR st.school_id = $1)))
         AND (
           LOWER(TRIM(st.grade)) = LOWER(TRIM(c.name))
           OR LOWER(TRIM(st.grade)) LIKE LOWER(TRIM(c.name)) || '%'
           OR (LOWER(c.name) LIKE '%jr%' AND (LOWER(st.grade) LIKE '%lkg%' OR LOWER(st.grade) LIKE '%junior%' OR LOWER(st.grade) = 'kg'))
           OR (LOWER(c.name) LIKE '%sr%' AND (LOWER(st.grade) LIKE '%ukg%' OR LOWER(st.grade) LIKE '%senior%'))
           OR (LOWER(c.name) LIKE '%play%' AND LOWER(st.grade) LIKE '%play%')
           OR (LOWER(c.name) LIKE '%nursery%' AND LOWER(st.grade) LIKE '%nursery%')
           OR (LOWER(c.name) LIKE '%daycare%' AND LOWER(st.grade) LIKE '%daycare%')
         )
       )
       WHERE ($1::uuid IS NULL OR c.school_id = $1)
       GROUP BY c.id, s.name, u.first_name, u.last_name
       ${orderByClause}`, [tenantSchoolId || null]);
        res.json(result.rows);
    }
    catch (error) {
        console.error('Get classes error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});
exports.getClasses = getClasses;
const createClass = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { name, section, capacity, description, class_teacher_id, school_id } = req.body;
    if (!name) {
        res.status(400).json({ error: 'Class name is required' });
        return;
    }
    const resolvedSchoolId = (0, auth_middleware_1.getTenantSchoolId)(req) || school_id || null;
    try {
        const result = yield database_1.pool.query(`INSERT INTO classes (name, section, capacity, description, class_teacher_id, school_id) 
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`, [name, section || 'A', capacity ? parseInt(capacity) : 30, description || null, class_teacher_id || null, resolvedSchoolId]);
        res.status(201).json(result.rows[0]);
    }
    catch (error) {
        console.error('Create class error:', error);
        if (error.code === '23505') {
            res.status(400).json({ error: 'A class with this name already exists in this branch' });
        }
        else {
            res.status(500).json({ error: 'Internal server error' });
        }
    }
});
exports.createClass = createClass;
const updateClass = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const { name, section, capacity, description, class_teacher_id } = req.body;
    if (!name) {
        res.status(400).json({ error: 'Class name is required' });
        return;
    }
    try {
        const result = yield database_1.pool.query(`UPDATE classes 
       SET name = $1, section = COALESCE($2, section), capacity = COALESCE($3, capacity), description = $4, class_teacher_id = $5
       WHERE id = $6 RETURNING *`, [name, section || null, capacity ? parseInt(capacity) : null, description || null, class_teacher_id || null, id]);
        if (result.rows.length === 0) {
            res.status(404).json({ error: 'Class not found' });
            return;
        }
        res.json(result.rows[0]);
    }
    catch (error) {
        console.error('Update class error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});
exports.updateClass = updateClass;
const deleteClass = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    try {
        const result = yield database_1.pool.query(`DELETE FROM classes WHERE id = $1 RETURNING id`, [id]);
        if (result.rows.length === 0) {
            res.status(404).json({ error: 'Class not found' });
            return;
        }
        res.json({ message: 'Class deleted successfully' });
    }
    catch (error) {
        // If foreign key constraint fails
        if (error.code === '23503') {
            res.status(400).json({ error: 'Cannot delete class because it has associated sections or students' });
        }
        else {
            res.status(500).json({ error: 'Internal server error' });
        }
    }
});
exports.deleteClass = deleteClass;
