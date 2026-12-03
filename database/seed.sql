INSERT INTO categories(name, description)
    VALUES
        ('HARDWARE', 'Physical equipment issues'),
        ('SOFTWARE', 'Software and application issues'),
        ('NETWORK', 'Connection issues'),
        ('ACCESS', 'Access and permissions issues'),
        ('OTHER', 'Other types of issues') 
ON CONFLICT (name) DO NOTHING