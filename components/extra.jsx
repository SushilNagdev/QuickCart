 {/* When signed in, show UserButton */}
        <SignedIn>
          <UserButton ="/" />
        </SignedIn>

        {/* When signed out, show Account button */}
        <SignedOut>
          <button
            onClick={openSignIn}
            className="flex items-center gap-2 hover:text-gray-900 transition"
          >
            <Image src={assets.user_icon} alt="user icon" />
            Account
          </button>
        </SignedOut>