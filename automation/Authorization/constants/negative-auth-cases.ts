export const NEGATIVE_AUTH_CASES = {
    emptyCredentials: {
        id: 'AUTH-03',
        username: '',
        password: '',
        expectedError: 'Epic sadface: Username is required',
    },

    emptyPassword: {
        id: 'AUTH-04',
        username: 'standard_user',
        password: '',
        expectedError: 'Epic sadface: Password is required',
    },

    invalidPassword: {
        id: 'AUTH-05',
        username: 'standard_user',
        password: 'nopass',
        expectedError:
            'Epic sadface: Username and password do not match any user in this service',
    },

    invalidUsername: {
        id: 'AUTH-06',
        username: 'random_user',
        password: 'secret_sauce',
        expectedError:
            'Epic sadface: Username and password do not match any user in this service',
    },

    uppercaseUsername: {
        id: 'AUTH-07',
        username: 'STANDARD_USER',
        password: 'secret_sauce',
        expectedError:
            'Epic sadface: Username and password do not match any user in this service',
    },

    uppercasePassword: {
        id: 'AUTH-08',
        username: 'standard_user',
        password: 'SECRET_SAUCE',
        expectedError:
            'Epic sadface: Username and password do not match any user in this service',
    },

    invalidCredentials: {
        id: 'AUTH-09',
        username: 'nouser',
        password: 'pass',
        expectedError:
            'Epic sadface: Username and password do not match any user in this service',
    },

    usernameLeadingSpaces: {
        id: 'AUTH-10 a',
        username: ' standard_user',
        password: 'secret_sauce',
        expectedError:
            'Epic sadface: Username and password do not match any user in this service',
    },

    usernameTrailingSpaces: {
        id: 'AUTH-10 b',
        username: 'standard_user ',
        password: 'secret_sauce',
        expectedError:
            'Epic sadface: Username and password do not match any user in this service',
    },

    usernameBothSpaces: {
        id: 'AUTH-10 c',
        username: ' standard_user ',
        password: 'secret_sauce',
        expectedError:
            'Epic sadface: Username and password do not match any user in this service',
    },

    passwordLeadingSpaces: {
        id: 'AUTH-11 a',
        username: 'standard_user',
        password: ' secret_sauce',
        expectedError:
            'Epic sadface: Username and password do not match any user in this service',
    },

    passwordTrailingSpaces: {
        id: 'AUTH-11 b',
        username: 'standard_user',
        password: 'secret_sauce ',
        expectedError:
            'Epic sadface: Username and password do not match any user in this service',
    },

    passwordBothSpaces: {
        id: 'AUTH-11 c',
        username: 'standard_user',
        password: ' secret_sauce ',
        expectedError:
            'Epic sadface: Username and password do not match any user in this service',
    },
}