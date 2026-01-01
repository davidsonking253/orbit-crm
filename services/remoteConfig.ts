// This service allows you to trigger announcements remotely.
// When you are ready for full launch, you will host a simple JSON file 
// (e.g. on GitHub Gist or Netlify public folder) and update this URL.

interface RemoteConfig {
  showLaunchAnnouncement: boolean;
  launchVersion: string;
  announcementTitle: string;
  announcementMessage: string;
}

// SIMULATED REMOTE CONFIG
// On launch day, you would swap this fetch for a real URL like:
// const response = await fetch('https://orbit-crm.netlify.app/config.json');

export const checkRemoteConfig = async (): Promise<RemoteConfig | null> => {
  try {
    // Simulating a network check (replace with real fetch later)
    await new Promise(resolve => setTimeout(resolve, 1000));

    // CHANGE THIS TO 'true' TO TEST THE LAUNCH SCREEN LOCALLY
    const IS_LAUNCH_DAY = false; 

    return {
      showLaunchAnnouncement: IS_LAUNCH_DAY,
      launchVersion: '1.0.0',
      announcementTitle: "Orbit 1.0 Has Lifted Off!",
      announcementMessage: "We are out of Beta. All AI features are now unlocked. Thank you for being an early adopter."
    };
  } catch (error) {
    console.warn("Failed to fetch remote config", error);
    return null;
  }
};