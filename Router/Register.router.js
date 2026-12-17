import {Router} from 'express'
import { Login, Register } from '../Controller/Register.controller.js';
import Account from '../Controller/Account.controller.js';
import IsLogedIn from '../Middleware/Auth.middleware.js';
import Transction from '../Controller/Transaction.controller.js';
import RefreshToken from '../Controller/RefreshToken.controller.js';

const router=Router();

router.route('/register').post(Register);
router.route('/login').post(Login);
router.route('/account').post(IsLogedIn,Account);
router.route('/transaction').post(IsLogedIn,Transction);
router.route('/refresh').post(IsLogedIn,RefreshToken);


export default router;