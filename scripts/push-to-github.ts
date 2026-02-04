import { getUncachableGitHubClient } from '../server/github';

async function pushToGitHub() {
  try {
    const octokit = await getUncachableGitHubClient();
    
    // Get authenticated user info
    const { data: user } = await octokit.users.getAuthenticated();
    console.log(`Authenticated as: ${user.login}`);
    
    // Create a new repository
    const repoName = 'andrum';
    const repoDescription = 'ANDRUM - A breathing space inside your workday. A mobile companion app for embodied regulation practices.';
    
    try {
      const { data: repo } = await octokit.repos.createForAuthenticatedUser({
        name: repoName,
        description: repoDescription,
        private: false,
        auto_init: false,
      });
      
      console.log(`Repository created: ${repo.html_url}`);
      console.log(`\nTo push your code to this repository, run these git commands:`);
      console.log(`\ngit remote add origin ${repo.clone_url}`);
      console.log(`git branch -M main`);
      console.log(`git push -u origin main`);
      
    } catch (error: any) {
      if (error.status === 422) {
        console.log(`Repository '${repoName}' may already exist.`);
        console.log(`Check: https://github.com/${user.login}/${repoName}`);
      } else {
        throw error;
      }
    }
    
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

pushToGitHub();
