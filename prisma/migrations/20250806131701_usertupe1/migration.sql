-- DropForeignKey
ALTER TABLE `userdetails` DROP FOREIGN KEY `UserDetails_userId_fkey`;

-- AddForeignKey
ALTER TABLE `userdetails` ADD CONSTRAINT `userdetails_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- RenameIndex
ALTER TABLE `userdetails` RENAME INDEX `UserDetails_userId_key` TO `userdetails_userId_key`;
