import { NextRequest, NextResponse } from 'next/server';
import { User } from '../../../lib/types';

// In-memory storage for demo purposes
// In production, this would be replaced with a database
let users: User[] = [
  {
    userId: 'fid_12345',
    username: 'sculptor_prime',
    profilePicUrl: '/api/placeholder/32/32'
  },
  {
    userId: 'fid_67890',
    username: 'crystal_artist',
    profilePicUrl: '/api/placeholder/32/32'
  },
  {
    userId: 'fid_11111',
    username: 'bronze_master',
    profilePicUrl: '/api/placeholder/32/32'
  },
  {
    userId: 'fid_22222',
    username: 'marble_crafter',
    profilePicUrl: '/api/placeholder/32/32'
  }
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const username = searchParams.get('username');

    let filteredUsers = users;

    // Filter by userId if specified
    if (userId) {
      filteredUsers = filteredUsers.filter(user => user.userId === userId);
    }

    // Filter by username if specified
    if (username) {
      filteredUsers = filteredUsers.filter(user =>
        user.username.toLowerCase().includes(username.toLowerCase())
      );
    }

    return NextResponse.json({
      success: true,
      data: filteredUsers,
      count: filteredUsers.length
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch users' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, username, profilePicUrl } = body;

    // Validate required fields
    if (!userId || !username) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: userId and username' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = users.find(user => user.userId === userId);
    if (existingUser) {
      return NextResponse.json(
        { success: false, error: 'User already exists' },
        { status: 409 }
      );
    }

    // Create new user
    const newUser: User = {
      userId,
      username,
      profilePicUrl: profilePicUrl || '/api/placeholder/32/32'
    };

    // Add to storage
    users.push(newUser);

    return NextResponse.json({
      success: true,
      data: newUser
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating user:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create user' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, username, profilePicUrl } = body;

    // Validate required fields
    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'Missing required field: userId' },
        { status: 400 }
      );
    }

    // Find and update user
    const userIndex = users.findIndex(user => user.userId === userId);
    if (userIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    // Update user data
    if (username) users[userIndex].username = username;
    if (profilePicUrl) users[userIndex].profilePicUrl = profilePicUrl;

    return NextResponse.json({
      success: true,
      data: users[userIndex]
    });
  } catch (error) {
    console.error('Error updating user:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update user' },
      { status: 500 }
    );
  }
}

