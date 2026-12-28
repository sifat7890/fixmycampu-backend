
import httpStatus from 'http-status'
import catchAsync from '../../utils/catchAsync'
import sendResponse from '../../utils/sendResponse'
import { authServices } from './auth.service'

const loginUser = catchAsync(async (req, res) => {
  const result = await authServices.loginUser(req.body)

  const { accessToken, user } = result

  // Set access token in HTTP-only cookie
  res.cookie('accessToken', accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 1000, // 1 hour
    path: '/',
  })

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'User login successful',
    data: {
      user: {
        _id: user.id,
        username: user.name,
        email: user.email,
        role: user.role,
      },
    },
  })
})

const logoutUser = catchAsync(async (req, res) => {
  res.clearCookie('accessToken', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
  })

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Logout successful!',
    data: null,
  })
})

export const authContoller = {
  loginUser,
  logoutUser,
}
