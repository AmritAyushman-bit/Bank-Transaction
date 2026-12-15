import {Router} from 'express'
import { Login, Register } from '../Controller/Register.controller.js';
import Account from '../Controller/Account.controller.js';
import IsLogedIn from '../Middleware/Auth.middleware.js';

const router=Router();

router.route('/register').post(Register);
router.route('/login').post(Login);
router.route('/account').post(IsLogedIn,Account)


export default router;